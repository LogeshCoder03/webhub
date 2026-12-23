import NavigationBar from "@/components/NavigationBar";
import Footer from "@/components/Footer";

export default async function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
      <NavigationBar />
      <main>{children}</main>
      <Footer />
    </main>
  );
}
