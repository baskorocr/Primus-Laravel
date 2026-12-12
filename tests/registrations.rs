use app::models::User;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_registration_page_renders(app: Application) {
    app.get("/register")
        .await
        .assert_ok()
        .assert_inertia()
        .component("auth/Register");
}

#[laravel::test]
async fn new_users_can_register(app: Application) -> laravel::Result<()> {
    let response = app
        .post("/register")
        .form([
            ("name", "Taylor Otwell"),
            ("email", "Taylor@Example.com"),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await;

    let user = User::first_where(User::email.eq("taylor@example.com"))
        .await?
        .expect("the user should be created");

    response.assert_redirect_to("/dashboard").assert_authenticated_as(&user);
    assert_eq!(user.name, "Taylor Otwell");

    Ok(())
}

#[laravel::test]
async fn registration_requires_a_unique_email(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/register")
        .form([
            ("name", "Someone Else"),
            ("email", user.email.as_str()),
            ("password", "password"),
            ("password_confirmation", "password"),
        ])
        .await
        .assert_invalid(&["email"])
        .assert_guest();

    app.assert_database_count("users", 1).await;

    Ok(())
}

#[laravel::test]
async fn registration_requires_a_confirmed_password_of_eight_characters(app: Application) {
    app.post("/register")
        .form([
            ("name", "Taylor Otwell"),
            ("email", "taylor@example.com"),
            ("password", "short"),
            ("password_confirmation", "different"),
        ])
        .await
        .assert_invalid(&["password"])
        .assert_guest();

    app.assert_database_missing("users", json!({ "email": "taylor@example.com" }))
        .await;
}
