import { ScrollArea } from "@/components/ui/scroll-area";
import { Home } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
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
    <aside className="w-1/4 fixed left-0 h-94 z-50 px-2">
      <ScrollArea>
        {Object.entries(links).map(([key, values], idx) => (
          <div className="px-1" key={idx}>
            <h2 className="text-[13px] font-medium px-2 text-muted-foreground">
              {key}
            </h2>
            <div className="py-2 flex flex-col text-sm">
              {values.map((value, idx) => (
                <Link
                  href={value.url}
                  key={idx}
                  className="font-normal text-sm hover:bgj-muted w-fit rounded p-2 relative"
                >
                  {path === value.title.toLowerCase() && (
                    <span className="h-full w-full inset-0 opacity-100 -z-10 rounded bg-muted absolute" />
                  )}
                  <span>{value.title}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </ScrollArea>
    </aside>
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
    <div className="grid grid-rows-[64px_1fr] h-screen">
      <div className=""></div>

      <div className="flex h-full">
        <Suspense>
          <BlogSidebar params={params} />
        </Suspense>
        <div className="flex-1 ml-30 md:ml-80 lg:ml-80">{children}</div>
      </div>
    </div>
  );
};

export default BlogLayout;
