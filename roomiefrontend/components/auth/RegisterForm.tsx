"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({ resolver });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const onValid = () => setSubmitted(true);

  return (
    <form
      noValidate
      className="flex flex-col gap-3"
      onChange={() => setSubmitted(false)}
      onSubmit={handleSubmit(onValid, () => setSubmitted(false))}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
          Full name
        </label>
        <input
          id="name"
          className="text-input"
          placeholder="Your full name"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby="name-error"
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.name.message}
          </p>
        )}
      </div>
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
        <label htmlFor="password" className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            className="text-input pr-18"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create a password"
            required
            aria-invalid={!!errors.password}
            aria-describedby="password-note"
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

        {errors.password ? (
          <p id="password-note" role="alert" className="text-sm font-semibold text-danger">
            {errors.password.message}
          </p>
        ) : (
          <p id="password-note" className="text-xs text-ink-soft">
            8 or more characters, with a letter and a number.
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirmPassword" className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
          Confirm password
        </label>
        <div className="relative">
          <input
            id="confirmPassword"
            className="text-input pr-18"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Type it again"
            required
            aria-invalid={!!errors.confirmPassword}
            aria-describedby="confirmPassword-error"
            {...register("confirmPassword")}
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
            className="absolute inset-y-0 right-0 min-w-16 cursor-pointer rounded-input px-4 text-sm font-semibold text-primary"
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>
        {errors.confirmPassword && (
          <p id="confirmPassword-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-primary mt-2">
        Create account
      </button>
      {submitted && <p role="status" className="text-sm text-ink-soft">Form validated. This preview does not send your information.</p>}
    </form>
  );
}
