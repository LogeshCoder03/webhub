import { createNotificationAction, deleteNotificationAction, updateNotificationAction } from "@/actions/notificationAction"
import { auth } from "@/auth"
import AdminClient from "@/components/admin/AdminClient"
import { notificationsColumns } from "@/components/admin/columns"
import { Notification } from "@/lib/generated/prisma/client"
import { notificationInputFields } from "@/lib/inputFields"
import { getAllNotifications } from "@/services/notification.service"
import { redirect } from "next/navigation"
import { connection } from "next/server"

const AdminNotificationPage = async() => {
    await connection()
    const session=await auth()
    if (session?.user) {
        if (!session?.user.isSuperUser) {
            redirect('/')
        }
    }else{
        redirect('/login')
    }
    const data=await getAllNotifications()
    return (
        <AdminClient<Notification>
        columns={notificationsColumns}
        data={data}
        fields={notificationInputFields}
        filterName='id'
        onCreate={createNotificationAction}
        onDelete={deleteNotificationAction}
        onUpdate={updateNotificationAction}
        />
    )
}

export default AdminNotificationPage