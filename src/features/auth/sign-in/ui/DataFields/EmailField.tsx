import type { LoginForm } from "../../model/types";
import { Mail } from "lucide-react";
import { useFormContext } from "react-hook-form";

export default function EmailField() {
  const { register } = useFormContext<LoginForm>();

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold" htmlFor="email">
        Почта
      </label>
      <div className="auth-field">
        <Mail size={20} strokeWidth={1.7} />
        <input
          required
          autoComplete="email"
          id="email"
          placeholder="name@example.com"
          type="email"
          {...register("email")}
        />
      </div>
    </div>
  );
}
