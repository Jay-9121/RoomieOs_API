import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="display text-3xl sm:text-4xl">
        Sign in to Roomie OS
      </h1>
      <p className="mt-2 mb-7 text-sm text-ink-soft">
        Use the email and password you registered with.
      </p>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-ink-soft">
        New here?{" "}
        <Link href="/register" className="link">
          Create account
        </Link>
      </p>
    </>
  );
}
