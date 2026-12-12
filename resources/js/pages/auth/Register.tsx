import { Form } from '@inertiajs/react';

import { Field, PasswordField, PrimaryButton } from '@/components/form';
import AuthLayout, { AuthLink } from '@/layouts/AuthLayout';

export default function Register() {
    return (
        <AuthLayout
            title="Create your account"
            description="Get started in less than a minute."
            footer={
                <>
                    Already have an account? <AuthLink href="/login">Log in</AuthLink>
                </>
            }
        >
            <Form
                action="/register"
                method="post"
                resetOnError={['password', 'password_confirmation']}
                className="flex flex-col gap-5"
            >
                {({ errors, processing }) => (
                    <>
                        <Field
                            label="Full name"
                            name="name"
                            autoComplete="name"
                            placeholder="Jane Doe"
                            required
                            autoFocus
                            error={errors.name}
                        />
                        <Field
                            label="Email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            required
                            error={errors.email}
                        />
                        <PasswordField
                            label="Password"
                            name="password"
                            autoComplete="new-password"
                            required
                            hint="Use 8 or more characters."
                            error={errors.password}
                        />
                        <PasswordField
                            label="Confirm password"
                            name="password_confirmation"
                            autoComplete="new-password"
                            required
                            error={errors.password_confirmation}
                        />

                        <PrimaryButton type="submit" processing={processing} className="mt-1 w-full">
                            {processing ? 'Creating account…' : 'Create account'}
                        </PrimaryButton>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
