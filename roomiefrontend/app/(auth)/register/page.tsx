import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="display text-3xl sm:text-4xl">
        Create your Roomie OS account
      </h1>
      <p className="mt-2 mb-6 text-sm text-ink-soft">
        Enter your name and email, then choose a password.
      </p>

      <RegisterForm />

      <p className="mt-5 text-center text-sm text-ink-soft">
        Already have an account?{" "}
        <Link href="/login" className="link">
          Log in
        </Link>
      </p>
    </>
  );
}
