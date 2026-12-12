use std::fs;
use std::path::{Path, PathBuf};
use std::process::ExitCode;

const SUPPORTED_LARAVEL_RUST: &str = "0.3";

/// A file the installer writes, embedded from the Primus demo application at compile time.
struct Stub {
    path: &'static str,
    contents: &'static str,
    /// The untouched `laravel new --rust` version of a file Primus replaces, if any.
    skeleton: Option<&'static str>,
}

macro_rules! add {
    ($path:literal) => {
        Stub {
            path: $path,
            contents: include_str!(concat!("../../", $path)),
            skeleton: None,
        }
    };
}

macro_rules! replace {
    ($path:literal) => {
        Stub {
            path: $path,
            contents: include_str!(concat!("../../", $path)),
            skeleton: Some(include_str!(concat!("../skeleton/", $path))),
        }
    };
}

const STUBS: &[Stub] = &[
    add!("src/http/handlers/dashboard.rs"),
    add!("src/http/handlers/password.rs"),
    add!("src/http/handlers/registrations.rs"),
    add!("src/http/handlers/sessions.rs"),
    replace!("src/http/handlers/mod.rs"),
    replace!("src/http/middleware/handle_inertia_requests.rs"),
    replace!("src/routes/web.rs"),
    add!("tests/dashboard.rs"),
    add!("tests/password.rs"),
    add!("tests/registrations.rs"),
    add!("tests/sessions.rs"),
    replace!("resources/css/app.css"),
    replace!("resources/views/app.html"),
    add!("resources/js/components/appearance.tsx"),
    add!("resources/js/components/avatar.tsx"),
    add!("resources/js/components/form.tsx"),
    add!("resources/js/components/icons.tsx"),
    add!("resources/js/hooks/use-appearance.ts"),
    add!("resources/js/layouts/AppLayout.tsx"),
    add!("resources/js/layouts/AuthLayout.tsx"),
    add!("resources/js/pages/Dashboard.tsx"),
    add!("resources/js/pages/auth/Login.tsx"),
    add!("resources/js/pages/auth/Register.tsx"),
    add!("resources/js/pages/settings/Password.tsx"),
    replace!("resources/js/pages/Welcome.tsx"),
    add!("resources/js/types/index.d.ts"),
];

struct Options {
    root: PathBuf,
    force: bool,
    dry_run: bool,
}

enum Outcome {
    Created,
    Replaced,
    Unchanged,
    Skipped,
}

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();

    match args.first().map(String::as_str) {
        Some("install") => match parse_options(&args[1..]) {
            Ok(options) => install(&options),
            Err(message) => fail(&message),
        },
        Some("-V" | "--version") => {
            println!("primus {}", env!("CARGO_PKG_VERSION"));
            ExitCode::SUCCESS
        }
        None | Some("-h" | "--help" | "help") => {
            print_help();
            ExitCode::SUCCESS
        }
        Some(other) => fail(&format!("unknown command `{other}`; run `primus --help`")),
    }
}

fn install(options: &Options) -> ExitCode {
    if let Err(message) = ensure_laravel_rust_app(&options.root) {
        return fail(&message);
    }

    println!("Installing Primus into {}\n", options.root.display());

    let mut skipped = Vec::new();
    let mut changed = 0;

    for stub in STUBS {
        let outcome = match install_stub(stub, options) {
            Ok(outcome) => outcome,
            Err(message) => return fail(&message),
        };

        let label = match outcome {
            Outcome::Created => "created",
            Outcome::Replaced => "replaced",
            Outcome::Unchanged => "unchanged",
            Outcome::Skipped => "skipped",
        };
        println!("  {label:<10} {}", stub.path);

        match outcome {
            Outcome::Created | Outcome::Replaced => changed += 1,
            Outcome::Skipped => skipped.push(stub.path),
            Outcome::Unchanged => {}
        }
    }

    if options.dry_run {
        println!("\nDry run: nothing was written. {changed} file(s) would change.");
    }

    if !skipped.is_empty() {
        println!(
            "\n{} file(s) were skipped because you have changed them:",
            skipped.len()
        );
        for path in &skipped {
            println!("  - {path}");
        }
        println!("Merge Primus's version by hand, or run `primus install --force` to overwrite them.");
    }

    if !options.dry_run {
        print_next_steps();
    }

    ExitCode::SUCCESS
}

fn install_stub(stub: &Stub, options: &Options) -> Result<Outcome, String> {
    let target = options.root.join(stub.path);
    let existing = match fs::read_to_string(&target) {
        Ok(contents) => Some(contents),
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => None,
        Err(error) => return Err(format!("couldn't read {}: {error}", target.display())),
    };

    let outcome = match existing {
        None => Outcome::Created,
        Some(current) if same(&current, stub.contents) => return Ok(Outcome::Unchanged),
        Some(current) if options.force || stub.skeleton.is_some_and(|skeleton| same(&current, skeleton)) => {
            Outcome::Replaced
        }
        Some(_) => return Ok(Outcome::Skipped),
    };

    if !options.dry_run {
        write(&target, stub.contents)?;
    }

    Ok(outcome)
}

fn ensure_laravel_rust_app(root: &Path) -> Result<(), String> {
    let manifest = fs::read_to_string(root.join("Cargo.toml")).map_err(|_| {
        format!(
            "{} has no Cargo.toml; run `primus install` from the root of a Laravel for Rust application",
            root.display()
        )
    })?;

    let Some(dependency) = manifest
        .lines()
        .find(|line| line.trim_start().starts_with("laravel-rust"))
    else {
        return Err("this Cargo.toml doesn't depend on `laravel-rust`; is this a Laravel for Rust application?".into());
    };

    for required in ["src/app.rs", "src/http/handlers/mod.rs", "resources/js/app.tsx"] {
        if !root.join(required).exists() {
            return Err(format!(
                "{required} is missing; Primus needs an application created with `laravel new <name> --rust`"
            ));
        }
    }

    if !dependency.contains(&format!("\"{SUPPORTED_LARAVEL_RUST}")) {
        eprintln!(
            "warning: Primus was built for laravel-rust {SUPPORTED_LARAVEL_RUST}; this application uses `{}`\n",
            dependency.trim()
        );
    }

    Ok(())
}

fn write(target: &Path, contents: &str) -> Result<(), String> {
    if let Some(parent) = target.parent() {
        fs::create_dir_all(parent).map_err(|error| format!("couldn't create {}: {error}", parent.display()))?;
    }

    fs::write(target, contents).map_err(|error| format!("couldn't write {}: {error}", target.display()))
}

fn same(left: &str, right: &str) -> bool {
    left.replace("\r\n", "\n") == right.replace("\r\n", "\n")
}

fn parse_options(args: &[String]) -> Result<Options, String> {
    let mut options = Options {
        root: std::env::current_dir().map_err(|error| format!("couldn't read the current directory: {error}"))?,
        force: false,
        dry_run: false,
    };

    let mut args = args.iter();
    while let Some(arg) = args.next() {
        match arg.as_str() {
            "--force" | "-f" => options.force = true,
            "--dry-run" => options.dry_run = true,
            "--path" => {
                let path = args.next().ok_or("`--path` needs a directory")?;
                options.root = PathBuf::from(path);
            }
            other => return Err(format!("unknown option `{other}`; run `primus --help`")),
        }
    }

    Ok(options)
}

fn print_next_steps() {
    println!(
        "
Primus is installed. Next steps:

  cargo build          # compile the new handlers
  laravel migrate      # create the users and sessions tables (if you haven't yet)
  cargo test           # run the authentication tests
  laravel dev          # start the app, then open http://localhost:8000/register
"
    );
}

fn print_help() {
    println!(
        "primus {}
Breeze-style authentication scaffolding for Laravel for Rust.

USAGE:
    primus install [OPTIONS]

OPTIONS:
    --path <DIR>    Install into DIR instead of the current directory
    --dry-run       Show what would change without writing anything
    -f, --force     Overwrite files you have changed
    -h, --help      Print this help
    -V, --version   Print the version

Run `primus install` from the root of an application created with
`laravel new <name> --rust`.",
        env!("CARGO_PKG_VERSION")
    );
}

fn fail(message: &str) -> ExitCode {
    eprintln!("error: {message}");
    ExitCode::FAILURE
}
