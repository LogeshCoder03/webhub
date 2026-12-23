import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
const GuestLayoutWrapper = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth();
  if (session?.user) {
    redirect("/auth");
    
  }
  return <div>{children}</div>;
};

export default GuestLayoutWrapper;
