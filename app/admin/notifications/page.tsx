import { createNotificationAction, deleteNotificationAction, updateNotificationAction } from "@/actions/notificationAction"
import AdminClient from "@/components/admin/AdminClient"
import { notificationsColumns } from "@/components/admin/columns"
import { Notification } from "@/lib/generated/prisma/client"
import { notificationInputFields } from "@/lib/inputFields"
import { getAllNotifications } from "@/services/notification.service"

const AdminNotificationPage = async({searchParams}:{searchParams:Promise<{page:number}>}) => {
    const {page}=await searchParams

    const data=await getAllNotifications(page)
    return (
        <AdminClient<Notification>
        columns={notificationsColumns}
        data={data.data}
        fields={notificationInputFields}
        filterName='id'
        onCreate={createNotificationAction}
        onDelete={deleteNotificationAction}
        onUpdate={updateNotificationAction}
        totalPages={data.pagination.totalPages}

        />
    )
}

export default AdminNotificationPage