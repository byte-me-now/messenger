import { Card, CardHeader, CardBody } from "@heroui/card";
import { Link } from "@heroui/link";
import { Input } from "@heroui/input";
import { Divider } from "@heroui/divider";
import { DatePicker } from "@heroui/date-picker";
import { Select, SelectItem } from "@heroui/react";
import { CalendarDate } from "@internationalized/date";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { FormEvent, useState } from "react";
import { parseDate } from "@internationalized/date";
import { useFetcher } from "react-router-dom";

const SignUp = () => {
  const countries = [
    { key: "ru", label: "Россия" },
    { key: "by", label: "Беларусь" },
    { key: "kz", label: "Казахстан" },
  ];

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");

  const [birth, setBirth] = useState<CalendarDate | null>(null);
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const fetcher = useFetcher();

  const handleDateChange = (newDate: CalendarDate | null) => {
    setBirth(newDate);
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    fetcher.submit(
      {
        name,
        surname,
        birth: birth ? birth.toString() : null,
        country,
        email,
        password,
      },
      {
        method: "POST",
        action: "/register",
      },
    );
  };

  return (
    <section className="hero is-primary flex justify-center px-2">
      <Form
        className={"max-w-[600px] w-full mt-20"}
        onSubmit={handleFormSubmit}
      >
        <Card className={"w-full"}>
          <CardHeader className="flex justify-center">
            <div className={"flex flex-col text-center"}>
              <h1 className={"text-5xl font-display"}>Регистрация</h1>

              <div className={"mt-2"}>
                <p className={"font-medium"}>
                  Уже есть аккаунт? <Link href={"#"}>Войти в аккаунт</Link>
                </p>
              </div>
            </div>
          </CardHeader>

          <CardBody className={"flex flex-col gap-3 mx-auto"}>
            <Input
              isRequired
              label={"Имя"}
              name={"name"}
              placeholder={"Виктория"}
              size={"lg"}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label={"Фамилия"}
              name={"surname"}
              placeholder={"Антонова"}
              size={"lg"}
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
            />

            <Divider />

            <DatePicker
              isRequired
              label="Дата рождения"
              maxValue={parseDate(new Date().toISOString().split("T")[0])}
              placeholderValue={new CalendarDate(2009, 5, 20)}
              value={birth}
              onChange={handleDateChange}
            />
            <Select
              label={"Страна проживания"}
              placeholder={"Выберите страну"}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              {countries.map((country) => (
                <SelectItem key={country.key}>{country.label}</SelectItem>
              ))}
            </Select>
            <Input
              isRequired
              label={"Почта"}
              placeholder={"email@vk.com"}
              size={"lg"}
              type={"email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Divider />

            <Input
              isRequired
              label={"Пароль"}
              size={"lg"}
              type={"password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Input
              isRequired
              label={"Повторите пароль"}
              size={"lg"}
              type={"password"}
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
            />

            <Button
              className={"font-bold text-lg mt-4"}
              color={"primary"}
              type="submit"
            >
              Продолжить
            </Button>
          </CardBody>
        </Card>
      </Form>
    </section>
  );
};

export default SignUp;
