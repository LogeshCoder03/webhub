import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminWrapper from "@/app/admin/AdminWrapper";
import Loader from "@/components/Loader";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Suspense } from "react";

const AdminLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense fallback={<Loader/>}>
    <AdminWrapper>
      <SidebarProvider>
        <AdminSidebar />
        <main className="w-full px-8  overflow-hidden scrollbar-thumb-accent">
          <SidebarTrigger />
          {children}
        </main>
      </SidebarProvider>
    </AdminWrapper>
    </Suspense>
  );
};

export default AdminLayout;
