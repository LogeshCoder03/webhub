import { auth } from "@/auth"
import { db } from "@/lib/db"
import { Notification } from "@/lib/generated/prisma/client"
import { revalidatePath } from "next/cache"
import { cacheLife, cacheTag } from "next/cache"

const  pageSize=10

export const getAllNotifications=async (page:number=1) => {
    'use cache'
    cacheTag("notifications")
    cacheLife("hours")
    const skip=(page-1)*pageSize
    const [notifications,totalRecords]=await Promise.all([
        db.notification.findMany({
            skip,
            take:pageSize,
            orderBy:{
                createdAt:"desc"
            }
        }),
        db.notification.count()
    ])
    const totalPages = Math.ceil(totalRecords / pageSize);
    return {
        data:notifications,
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
export const getUserNotificaions=async()=>{
    const session=await auth()
    const userId=Number(session?.user?.id)
    const notifications=await db.notification.findMany({where:{userId}})
    return notifications
}
export const createNotification=async(data:Notification)=>{
    const notification=await db.notification.create({data})
    revalidatePath('/admin/notificatios')
    return notification
} 

export const deleteNotification=async(id:number)=>{
    const notification=await db.notification.delete({where:{id}})
    revalidatePath('/admin/notificatios')
    return notification
} 

export const updateNotification=async(id:number,data:Notification)=>{
    const notification=await db.notification.update({where:{id},data})
    revalidatePath('/admin/notificatios')
    return notification
} 
export const sendNotification=async({message="",title,type}:Partial<Notification>)=>{
    const session=await auth()
    const userId=Number(session?.user?.id)
    await db.notification.create({
        data:{
            userId,
            message,
            title,
            type
        }
    })
}