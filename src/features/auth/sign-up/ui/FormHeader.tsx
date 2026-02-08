import { Link } from "@heroui/link";

const FormHeader = () => {
  return (
    <div className={"flex flex-col text-center"}>
      <h1 className={"text-5xl font-display"}>Регистрация</h1>

      <div className={"mt-2"}>
        <p className={"font-medium"}>
          Уже есть аккаунт? <Link href={"/login"}>Войти в аккаунт</Link>
        </p>
      </div>
    </div>
  );
};

export default FormHeader;
