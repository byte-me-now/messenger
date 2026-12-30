import { FormProvider, useForm } from "react-hook-form";
import { useFetcher } from "react-router-dom";
import { RegisterForm } from "../model/types";
import {
  LocationFields,
  PasswordFields,
  PersonalFields,
  FormHeader,
} from "@/features/auth/sign-up";
import { filterAuthErrors } from "@/shared/lib/auth/filterAuthErrors";

export default function RegisterFormComponent() {
  const methods = useForm<RegisterForm>({ mode: "onTouched" });
  const fetcher = useFetcher<string>();
  const busy = fetcher.state !== "idle";

  return (
    <form
      className="auth-form"
      onSubmit={methods.handleSubmit((data) => {
        fetcher.submit(
          {
            name: data.name,
            surname: data.surname || "",
            country: data.country || "",
            email: data.email,
            password: data.password,
            dateOfBirth: data.dateOfBirth,
          },
          { method: "post", action: "/register" },
        );
      })}
    >
      <FormHeader />
      <FormProvider {...methods}>
        <div className="grid grid-cols-2 gap-3">
          <PersonalFields />
        </div>
        <LocationFields />
        <PasswordFields />
      </FormProvider>
      {!busy && fetcher.data && (
        <p className="error-text" role="alert">
          {filterAuthErrors(fetcher.data)}
        </p>
      )}
      <button className="primary" disabled={busy} type="submit">
        {busy ? "Создаём…" : "Создать аккаунт"}
      </button>
    </form>
  );
}
