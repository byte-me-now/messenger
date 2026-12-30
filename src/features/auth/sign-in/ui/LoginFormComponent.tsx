import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Link, useFetcher } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LoginForm } from "../model/types";
import FormHeader from "./FormHeader";
import EmailField from "./DataFields/EmailField";
import PassField from "./DataFields/PassField";
import ResetPassword from "./ResetPassword";
import { filterAuthErrors } from "@/shared/lib/auth/filterAuthErrors";

export default function LoginFormComponent() {
  const fetcher = useFetcher<string>();
  const methods = useForm<LoginForm>();
  const [reset, setReset] = useState(false);
  const busy = fetcher.state !== "idle";

  return (
    <FormProvider {...methods}>
      {reset ? (
        <ResetPassword close={() => setReset(false)} />
      ) : (
        <form
          className="auth-form"
          onSubmit={methods.handleSubmit(({ email, password }) =>
            fetcher.submit(
              { email, password },
              { method: "POST", action: "/login" },
            ),
          )}
        >
          <FormHeader />
          <EmailField />
          <PassField reset={() => setReset(true)} />
          {!busy && fetcher.data && (
            <p className="error-text" role="alert">
              {filterAuthErrors(fetcher.data)}
            </p>
          )}
          <button className="primary" disabled={busy} type="submit">
            {busy ? "Входим…" : "Войти"}
            <ArrowRight size={19} />
          </button>
          <p className="mt-2 text-center text-sm text-muted">
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </p>
        </form>
      )}
    </FormProvider>
  );
}
