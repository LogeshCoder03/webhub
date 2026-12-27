import { db } from "@/lib/db"
import { Blog } from "@/lib/generated/prisma/client"
import { revalidatePath, revalidateTag } from "next/cache"
import { cacheLife, cacheTag } from "next/cache"
const  pageSize=10

export const getAllBlogs=async (page:number=1) => {
    'use cache'
    cacheTag("blogs")
    cacheLife("hours")
    const skip=(page-1)*pageSize
    const [blogs,totalRecords]=await Promise.all([
        db.blog.findMany({
            skip,
            take:pageSize,
            orderBy:{
                createdAt:"desc"
            }
        }),
        db.blog.count()
    ])
    const totalPages = Math.ceil(totalRecords / pageSize);
    return {
        data:blogs,
        pagination:{
            currentPage:page,
            pageSize:pageSize,
            totalRecords:totalRecords,
            totalPages:totalPages,
            hasNextPage:page<totalPages,
            hasPreviousPage:page>1,
        }
    }
}
export const getPublishedBlogs=async()=>{
    const blogs=await db.blog.findMany({where:{isPublished:true},include:{user:{select:{username:true}}}})    
    return blogs
}
export const createBlog=async(data:Blog)=>{
    const blog=await db.blog.create({data})
    revalidateTag('blogs',"hours")
    return blog
} 
export const deleteBlog=async(id:number)=>{
    const blog=await db.blog.delete({where:{id}})
    revalidatePath('/admin/blogs')
    return blog
} 

export const updateBlog=async(id:number,data:Blog)=>{
    const blog=await db.blog.update({where:{id},data})
    revalidatePath('/admin/blogs')
    return blog
} 