"use client";

import { FormProvider } from "react-hook-form";

import type { FieldValues, Path } from "react-hook-form";

import { CustomInputField, CustomPasswordField } from "@carefully-built/forms";
import { Button, useKitTexts } from "@carefully-built/ui";
import { cn } from "@carefully-built/ui/utils";
import { signupEmailFormTexts } from "../locale/auth-texts";

import type { AuthFormState } from "../types";

import { AuthError } from "./auth-error";

interface SignupEmailFormProps<TValues extends FieldValues>
  extends AuthFormState<TValues> {
  readonly emailLabel?: string;
  readonly emailPlaceholder?: string;
  readonly passwordLabel?: string;
  readonly passwordPlaceholder?: string;
  readonly submitLabel?: string;
  readonly loadingLabel?: string;
  readonly showPasswordLabel?: string;
  readonly hidePasswordLabel?: string;
  readonly className?: string;
  readonly errorClassName?: string;
  readonly buttonClassName?: string;
}

export function SignupEmailForm<TValues extends FieldValues>({
  form,
  onSubmit,
  loading = false,
  error,
  emailLabel: emailLabelProp,
  emailPlaceholder: emailPlaceholderProp,
  passwordLabel: passwordLabelProp,
  passwordPlaceholder: passwordPlaceholderProp,
  submitLabel: submitLabelProp,
  loadingLabel: loadingLabelProp,
  showPasswordLabel,
  hidePasswordLabel,
  className,
  errorClassName,
  buttonClassName,
}: SignupEmailFormProps<TValues>): React.ReactElement {
  const {
    emailLabel,
    emailPlaceholder,
    passwordLabel,
    passwordPlaceholder,
    submitLabel,
    loadingLabel,
  } = useKitTexts(signupEmailFormTexts, {
    emailLabel: emailLabelProp,
    emailPlaceholder: emailPlaceholderProp,
    passwordLabel: passwordLabelProp,
    passwordPlaceholder: passwordPlaceholderProp,
    submitLabel: submitLabelProp,
    loadingLabel: loadingLabelProp,
  });

  return (
    <FormProvider {...form}>
      <form
        className={cn("space-y-3", className)}
        onSubmit={(event) => {
          void form.handleSubmit(onSubmit)(event);
        }}
      >
        <CustomInputField<TValues>
          name={"email" as Path<TValues>}
          label={emailLabel}
          placeholder={emailPlaceholder}
          type="email"
          disabled={loading}
        />

        <CustomPasswordField<TValues>
          showPasswordLabel={showPasswordLabel}
          hidePasswordLabel={hidePasswordLabel}
          name={"password" as Path<TValues>}
          label={passwordLabel}
          placeholder={passwordPlaceholder}
          autoComplete="new-password"
          disabled={loading}
        />

        <AuthError error={error} className={errorClassName} />

        <Button className={cn("w-full", buttonClassName)} disabled={loading} type="submit">
          {loading ? loadingLabel : submitLabel}
        </Button>
      </form>
    </FormProvider>
  );
}
