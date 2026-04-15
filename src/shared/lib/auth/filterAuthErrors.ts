export const filterAuthErrors = (error: string) => {
  switch (error) {
    case "auth/invalid-credential":
      return "Неверный пароль";
    case "auth/missing-password":
      return "Введите пароль";
  }
};
