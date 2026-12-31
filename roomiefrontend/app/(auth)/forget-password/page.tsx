import type { Metadata } from "next";
import Link from "next/link";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgetPasswordPage() {
  return (
    <>
      <h1 className="display text-3xl sm:text-4xl">Recover your Roomie OS account</h1>

      <p className="mt-1 mb-6 text-ink-soft">
        Use the email you entered when you created your account.
      </p>

      <ForgetPasswordForm />

      <p className="mt-6 text-ink-soft">
        Remembered it?{" "}
        <Link href="/login" className="link">
          Back to sign in
        </Link>
      </p>
    </>
  );
}
