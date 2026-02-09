import { RegisterFormComponent } from "@/features/auth/sign-up";

const SignUp = () => {
  return (
    <section className="hero is-primary flex justify-center items-center xl:pt-20 xl:items-stretch px-2 h-[100dvh]">
      <RegisterFormComponent />
    </section>
  );
};

export default SignUp;
