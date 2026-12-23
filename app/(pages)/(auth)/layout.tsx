import Loader from "@/components/Loader";
import React, { Suspense } from "react";
import GuestLayoutWrapper from "./GuestLayoutWrapper";

const GuestLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<Loader />}>
      <GuestLayoutWrapper>{children}</GuestLayoutWrapper>
    </Suspense>
  );
};

export default GuestLayout;
