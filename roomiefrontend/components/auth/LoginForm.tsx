"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({ resolver });

  const [showPassword, setShowPassword] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const onValid = () => setSubmitted(true);

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onChange={() => setSubmitted(false)}
      onSubmit={handleSubmit(onValid, () => setSubmitted(false))}
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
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
      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="password" className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
            Password
          </label>
          <Link href="/forget-password" className="link text-xs">
            Forgot password?
          </Link>
        </div>

        <div className="relative">
          <input
            id="password"
            className="text-input pr-18"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Your password"
            required
            aria-invalid={!!errors.password}
            aria-describedby="password-error"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 min-w-16 cursor-pointer rounded-input px-4 text-sm font-semibold text-primary"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password && (
          <p id="password-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.password.message}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-primary mt-2">
        Log in
      </button>
      {submitted && <p role="status" className="text-sm text-ink-soft">Form validated. This preview does not send your information.</p>}
    </form>
  );
}
