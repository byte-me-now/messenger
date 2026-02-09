import { LoginFormComponent } from "@/features/auth/sign-in";

const SignIn = () => {
  return (
    <section className="hero is-primary flex px-2 justify-center items-center xl:pt-20 xl:items-stretch h-[100dvh]">
      <LoginFormComponent />
    </section>
  );
};

export default SignIn;
