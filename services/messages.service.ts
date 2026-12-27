'use server'
import {db} from "@/lib/db"
import { Message } from "@/lib/generated/prisma/client"
import { revalidatePath, updateTag } from "next/cache"
import { cacheLife, cacheTag } from "next/cache"

const  pageSize=10

export const getAllMessages=async (page:number=1) => {
    'use cache'
    cacheTag("messages")
    cacheLife("hours")
    const skip=(page-1)*pageSize
    const [messages,totalRecords]=await Promise.all([
        db.message.findMany({
            skip,
            take:pageSize,
            orderBy:{
                createdAt:"desc"
            }
        }),
        db.message.count()
    ])
    const totalPages = Math.ceil(totalRecords / pageSize);
    return {
        data:messages,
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

export const createMessage=async(data:Message)=>{
    const message=await db.message.create({data})
    updateTag('messages')
    return message
} 

export const deleteMessage=async(id:number)=>{
    const message=await db.message.delete({where:{id}})
    revalidatePath('/admin/projects/messages')
    return message
} 

export const updateMessage=async(id:number,data:Message)=>{
    const message=await db.message.update({where:{id},data})
    revalidatePath('/admin/projects/messages')
    return message
} 