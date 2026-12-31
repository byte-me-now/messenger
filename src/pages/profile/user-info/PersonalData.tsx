import { useThemeContext } from "../model/user-context";
import { countries } from "@/entities/user/model/personalData";
import { useAccount } from "@/entities/user/model/useUsername";

export default function PersonalData() {
  const user = useAccount();
  const { setActiveOverlay } = useThemeContext();
  const country = countries.find((item) => item.key === user.country)?.label;
  const fields = [
    ["Почта", user.email],
    ["Дата рождения", user.dateOfBirth?.split("-").reverse().join("."), true],
    ["Страна", country, true],
    [
      "Дата регистрации",
      user.created_at && new Date(user.created_at).toLocaleDateString("ru-RU"),
    ],
  ] as const;

  return (
    <article className="panel">
      <h2 className="mb-1 text-lg font-semibold">Личные данные</h2>
      <p className="mb-5 text-sm text-muted">Видны только вам</p>
      <dl className="space-y-3 text-sm">
        {fields.map(([label, value, editable]) => (
          <div key={label} className="flex flex-wrap justify-between gap-2">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium wrap-anywhere">
              {value ||
                (editable ? (
                  <button
                    className="text-link"
                    onClick={() => setActiveOverlay("profile")}
                  >
                    Указать
                  </button>
                ) : (
                  "Нет данных"
                ))}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
