import React, { Suspense } from "react";
import PrivateLayoutWrapper from "./PrivateLayoutWrapper";
import Loader from "@/components/Loader";

const PrivateLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<Loader/>}>
        <PrivateLayoutWrapper>{children}</PrivateLayoutWrapper>
    </Suspense>
  )
};

export default PrivateLayout;
