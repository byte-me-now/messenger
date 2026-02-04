import { Suspense, ReactNode } from "react";
import { FallBack } from "@/shared/ui/index.ts";

interface Props {
  children: ReactNode;
}

const LazyWrapper = ({ children }: Props) => (
  <Suspense fallback={<FallBack />}>{children}</Suspense>
);

export default LazyWrapper;
