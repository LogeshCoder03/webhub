import BlogCard from "@/components/blog/BlogCard";
import { getPublishedBlogs } from "@/services/blog.service";
import { connection } from "next/server";

async function ArticlePage({params}:{params:Promise<{path:string}>}) {
    await connection()
    const blogs=await getPublishedBlogs()
    const {path}=await params
    return (
        <div className="max-w-3xl space-y-2 h-full mb-10">
            {
                path==="articles"?<>
                {blogs.map(blog=>
                <BlogCard key={blog.id} 
                user={blog?.user} 
                date={blog.createdAt} 
                description={blog.description} 
                title={blog.title!}
                category={blog.category} 
                />)}
                </>:<>
                <div>Error</div>
                </>
            }
        </div>
    );
}

export default ArticlePage