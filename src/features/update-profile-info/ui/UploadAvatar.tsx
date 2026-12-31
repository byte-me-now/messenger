import { Camera } from "lucide-react";
import { useState } from "react";
import { uploadAvatar } from "../api/avatar/uploadAvatar";
import { UploadAvatarProps } from "../model/types";
import { useAccount } from "@/entities/user/model/useUsername";
import { ProfileAvatar } from "@/shared/ui";

export default function UploadAvatar({
  srcAvatar,
  revalidate,
}: UploadAvatarProps) {
  const { id, avatarVersion } = useAccount();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function change(file: File | null) {
    setBusy(true);
    setError("");
    try {
      await uploadAvatar(file, id);
      revalidate();
    } catch (e) {
      setError(
        e instanceof TypeError
          ? e.message
          : "Не удалось обновить фото. Проверьте файл и подключение.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="text-center">
      <label className="relative mx-auto block w-fit cursor-pointer">
        <input
          accept="image/jpeg,image/png,image/webp"
          aria-label="Загрузить аватар"
          className="peer sr-only"
          disabled={busy}
          type="file"
          onChange={(event) => {
            const file = event.target.files?.[0];

            event.target.value = "";
            if (file) change(file);
          }}
        />
        <ProfileAvatar srcAvatar={srcAvatar} />
        <Camera
          className="absolute right-0 bottom-0 rounded-xl bg-brand p-1.5 text-white peer-focus-visible:ring"
          size={32}
        />
      </label>
      <p className="mt-2 text-xs text-muted" role="status">
        {busy
          ? "Обновляем фото…"
          : "JPEG, PNG или WebP до 10 МБ. Фото обновляется сразу."}
      </p>
      {avatarVersion && (
        <button
          className="mt-2 text-sm text-rose-500"
          disabled={busy}
          type="button"
          onClick={() => change(null)}
        >
          Удалить фото
        </button>
      )}
      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
