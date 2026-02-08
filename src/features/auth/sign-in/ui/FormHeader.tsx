import { Link } from "@heroui/link";

const FormHeader = () => {
  return (
    <div className={"flex flex-col text-center"}>
      <h1 className={"text-5xl font-display"}>Вход</h1>

      <div className={"mt-2"}>
        <p className={"font-medium"}>
          Нет аккаунта? <Link href={"/register"}>Зарегистрироваться</Link>
        </p>
      </div>
    </div>
  );
};

export default FormHeader;
