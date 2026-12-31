const errors: Record<string, string> = {
  "auth/invalid-credential": "Неверная почта или пароль.",
  "auth/wrong-password": "Неверный пароль.",
  "auth/invalid-email": "Проверьте адрес почты.",
  "auth/email-already-in-use": "Эта почта уже зарегистрирована.",
  "auth/weak-password": "Выберите более сложный пароль.",
  "auth/too-many-requests": "Слишком много попыток. Попробуйте позже.",
  "auth/network-request-failed": "Нет связи с сервером. Проверьте интернет.",
  "invalid-profile": "Проверьте дату рождения и страну.",
  "profile-incomplete":
    "Аккаунт создан, но анкета не сохранилась. Войдите и заполните профиль.",
};

export const filterAuthErrors = (code: string) =>
  errors[code] || "Не удалось выполнить действие. Попробуйте ещё раз.";
