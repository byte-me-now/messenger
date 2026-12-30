import type { ReactNode } from "react";

export default function FooterLayout({
  navigation,
  children,
}: {
  navigation: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex h-dvh flex-col-reverse overflow-hidden md:flex-row">
      {navigation}
      <main className="min-h-0 min-w-0 flex-1 overflow-auto">{children}</main>
    </div>
  );
}
