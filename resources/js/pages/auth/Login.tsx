import { Form } from '@inertiajs/react';

import { Checkbox, Field, PasswordField, PrimaryButton } from '@/components/form';
import AuthLayout, { AuthLink } from '@/layouts/AuthLayout';

export default function Login() {
    return (
        <AuthLayout
            title="Welcome back"
            description="Log in to your account to continue."
            footer={
                <>
                    Don&apos;t have an account? <AuthLink href="/register">Create one</AuthLink>
                </>
            }
        >
            <Form action="/login" method="post" resetOnError={['password']} className="flex flex-col gap-5">
                {({ errors, processing }) => (
                    <>
                        <Field
                            label="Email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            required
                            autoFocus
                            error={errors.email}
                        />
                        <PasswordField
                            label="Password"
                            name="password"
                            autoComplete="current-password"
                            required
                            error={errors.password}
                        />

                        <Checkbox label="Remember me" name="remember" />

                        <PrimaryButton type="submit" processing={processing} className="mt-1 w-full">
                            {processing ? 'Logging in…' : 'Log in'}
                        </PrimaryButton>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
