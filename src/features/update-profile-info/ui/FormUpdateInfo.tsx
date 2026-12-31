import { Input, Textarea } from "@heroui/input";
import { useRevalidator } from "react-router-dom";
import { useState, FormEvent } from "react";
import updateUserInfo from "../api/info/updateUserInfo";
import { UpdateInfoFormProps } from "../model/types";
import { validBirthday } from "@/entities/user/model/personalData";
import CountrySelect from "@/entities/user/ui/CountrySelect";
import BirthdayPicker from "@/entities/user/ui/BirthdayPicker";
import { useAccount } from "@/entities/user/model/useUsername";

export function FormUpdateInfo({ onClose }: UpdateInfoFormProps) {
  const user = useAccount();
  const [dateOfBirth, setDateOfBirth] = useState(user.dateOfBirth || "");
  const [country, setCountry] = useState<typeof user.country>(
    user.country || "",
  );
  const { revalidate } = useRevalidator();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const value = (key: string) => String(fd.get(key) || "").trim();

    if (!value("name")) return setError("Введите имя");
    if (dateOfBirth && !validBirthday(dateOfBirth))
      return setError("Дата рождения не может быть в будущем");
    setBusy(true);
    try {
      await updateUserInfo({
        userId: user.id,
        dateOfBirth,
        country,
        name: value("name"),
        surname: value("surname"),
        bio: value("bio"),
      });
      revalidate();
      onClose();
    } catch {
      setError("Не удалось сохранить изменения. Попробуйте ещё раз.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="mt-3 flex flex-col gap-3" onSubmit={submit}>
      <Input
        isRequired
        defaultValue={user.name}
        label="Имя"
        maxLength={50}
        name="name"
      />
      <Input
        defaultValue={user.surname}
        label="Фамилия"
        maxLength={50}
        name="surname"
      />
      <Textarea
        defaultValue={user.bio}
        label="О себе"
        maxLength={240}
        name="bio"
      />
      <p className="text-xs text-muted">
        Фото, имя и описание видны другим пользователям в поиске.
      </p>
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold">Только для вас</legend>
        <BirthdayPicker value={dateOfBirth} onChange={setDateOfBirth} />
        <CountrySelect value={country} onChange={setCountry} />
      </fieldset>
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
      <div className="mt-3 flex justify-end gap-2">
        <button className="subtle" type="button" onClick={onClose}>
          Отмена
        </button>
        <button className="primary" disabled={busy} type="submit">
          Сохранить
        </button>
      </div>
    </form>
  );
}
