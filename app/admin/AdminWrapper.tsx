import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { connection } from "next/server";

const AdminWrapper = async ({ children }: { children: React.ReactNode }) => {
  await connection();
  const session = await auth();
  if (session?.user) {
    // @ts-ignore
    if (!session?.user.isSuperUser) {
      redirect("/");
    }
  } else {
    redirect("/signup");
  }
  return <div>{children}</div>;
};

export default AdminWrapper;
