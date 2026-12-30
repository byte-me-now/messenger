import { Link } from "react-router-dom";

export default function FormHeader() {
  return (
    <header>
      <h1>Регистрация</h1>
      <p className="mt-2 text-sm text-muted">
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </header>
  );
}
