import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Home } from "lucide-react";
import { Metadata } from "next";
import React, { Suspense } from "react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read articles about web development, Next.js, full-stack engineering, software architecture, and learning guides.",
};

const BlogSidebar = async ({
  params,
}: {
  params: Promise<{ path: string }>;
}) => {
  const { path } = await params;
  const links = {
    Blogs: [
      {
        title: "Articles",
        url: "/bolgs/articles",
        icon: Home,
      },
      {
        title: "Article",
        url: "/bolg/articles",
        icon: Home,
      },
    ],
  };
  return (
    <Sidebar>
      <SidebarContent>
        {Object.entries(links).map(([key, values], idx) => (
          <SidebarGroup key={idx}>
            <SidebarGroupLabel>{key}</SidebarGroupLabel>
            {values.map((v,i) => (
              <SidebarGroupContent key={i}>{v.title}</SidebarGroupContent>
            ))}
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
};

const BlogLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<any>;
}) => {
  return (
    <SidebarProvider>
      <Suspense>
          <BlogSidebar params={params} />
      </Suspense>
    <main className="w-full px-8 py-15">{children}</main>
    </SidebarProvider>
  );
};

export default BlogLayout;
