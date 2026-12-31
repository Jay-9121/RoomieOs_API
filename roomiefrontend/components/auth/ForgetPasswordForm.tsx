"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({ resolver });

  const [submitted, setSubmitted] = useState(false);
  const onValid = () => setSubmitted(true);

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onChange={() => setSubmitted(false)}
      onSubmit={handleSubmit(onValid, () => setSubmitted(false))}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          className="text-input"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.email.message}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-primary mt-2">
        Send reset link
      </button>
      {submitted && <p role="status" className="text-sm text-ink-soft">Form validated. This preview does not send your information.</p>}
    </form>
  );
}
