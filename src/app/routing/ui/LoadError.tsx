import { auth } from "@/shared/config/firebase/config";

export default function LoadError() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <div className="space-y-4 p-6 text-center">
        <h1 className="text-xl font-bold">Не удалось открыть мессенджер</h1>
        <p>Проверьте подключение и доступ к Firebase.</p>
        <button className="primary" onClick={() => location.reload()}>
          Повторить
        </button>
        <button
          className="subtle ml-3"
          onClick={async () => {
            await auth.signOut();
            location.assign("/login");
          }}
        >
          Ко входу
        </button>
      </div>
    </main>
  );
}
