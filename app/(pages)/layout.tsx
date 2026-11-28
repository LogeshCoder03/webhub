import NavigationBar from "@/components/NavigationBar";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import Loader from "@/components/Loader";
import { auth } from "@/auth";
<<<<<<< HEAD
import { connection } from "next/server";
=======
>>>>>>> 25b314652a4d9629051bf7224ce873397eeebc37

export default async function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
<<<<<<< HEAD
     await connection()
=======
>>>>>>> 25b314652a4d9629051bf7224ce873397eeebc37
    const session=await auth()   
  return (
    <Suspense fallback={<Loader />}>
      <NavigationBar session={session}/>
      <main>{children}</main>
      <Footer />
    </Suspense>
  );
}
