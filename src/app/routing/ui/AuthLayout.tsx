import { Outlet } from "react-router-dom";
import Brand from "@/shared/ui/brand/Brand";
import { ThemeSwitch } from "@/app/hero-ui/theme-switch";

export default function AuthLayout() {
  return (
    <main className="grid min-h-dvh grid-rows-[auto_1fr] lg:grid-cols-[1fr_1fr] lg:grid-rows-1">
      <section className="landscape auth-art relative hidden overflow-hidden bg-[#403994] px-[5vw] py-12 text-white lg:block">
        <Brand />
        <div className="absolute inset-x-4 top-[18%] text-center">
          <h2 className="text-[clamp(36px,min(3.85vw,6.7vh),74px)] font-bold tracking-[-0.045em]">
            На одной волне
          </h2>
          <p className="mt-2 text-[clamp(15px,1.17vw,21px)] font-medium text-white/90">
            Личные чаты и друзья в одном месте
          </p>
        </div>
      </section>
      <div className="flex items-center justify-between px-6 pt-6 lg:absolute lg:top-9 lg:right-10 lg:p-0">
        <div className="lg:hidden">
          <Brand />
        </div>
        <ThemeSwitch className="rounded-full border border-line text-muted" />
      </div>
      <div className="flex items-center justify-center px-6 py-12 lg:py-20">
        <div className="w-full max-w-[410px]">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
