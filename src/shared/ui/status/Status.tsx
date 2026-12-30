export default function Status({ error }: { error: boolean }) {
  return (
    <div className="p-8 text-center text-sm text-muted" role="status">
      {error ? (
        <>
          <p>Не удалось загрузить данные</p>
          <button className="subtle mt-4" onClick={() => location.reload()}>
            Повторить
          </button>
        </>
      ) : (
        "Загрузка…"
      )}
    </div>
  );
}
