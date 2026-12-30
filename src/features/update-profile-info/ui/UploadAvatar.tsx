import { Camera } from "lucide-react";
import { useState, ChangeEvent } from "react";
import { uploadAvatar } from "../api/avatar/uploadAvatar";
import { saveAvatarUrl } from "../api/avatar/saveAvatarUrl";
import { UploadAvatarProps } from "../model/types";
import { removeAvatars } from "../api/avatar/removeAvatars";
import { useAccount } from "@/entities/user/model/useUsername";
import { ProfileAvatar } from "@/shared/ui";

export default function UploadAvatar({
  srcAvatar,
  revalidate,
}: UploadAvatarProps) {
  const { id } = useAccount();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function change(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;
    e.target.value = "";
    setBusy(true);
    setError(false);
    try {
      const url = await uploadAvatar(file, id);

      await saveAvatarUrl(url, id);
      revalidate();
      if (srcAvatar) await removeAvatars(id, srcAvatar);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="text-center">
      <label className="relative mx-auto block w-fit cursor-pointer">
        <input
          accept="image/*"
          aria-label="Загрузить аватар"
          className="peer sr-only"
          disabled={busy}
          type="file"
          onChange={change}
        />
        <ProfileAvatar srcAvatar={srcAvatar} />
        <Camera
          className="absolute right-0 bottom-0 rounded-xl bg-brand p-1.5 text-white peer-focus-visible:ring"
          size={32}
        />
      </label>
      <p className="mt-2 text-xs text-muted">
        {busy ? "Загрузка…" : "Фото обновляется сразу"}
      </p>
      {error && (
        <p className="error-text" role="alert">
          Не удалось обновить фото
        </p>
      )}
    </div>
  );
}
