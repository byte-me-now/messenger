import type { LoginForm } from "../../model/types";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";

export default function PassField({ reset }: { reset: () => void }) {
  const { register } = useFormContext<LoginForm>();
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-semibold" htmlFor="password">
          Пароль
        </label>
        <button className="text-link" type="button" onClick={reset}>
          Забыли пароль?
        </button>
      </div>
      <div className="auth-field">
        <LockKeyhole size={20} strokeWidth={1.7} />
        <input
          required
          autoComplete="current-password"
          id="password"
          placeholder="Введите пароль"
          type={visible ? "text" : "password"}
          {...register("password")}
        />
        <button
          aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
          type="button"
          onClick={() => setVisible(!visible)}
        >
          <Icon size={20} strokeWidth={1.7} />
        </button>
      </div>
    </div>
  );
}
