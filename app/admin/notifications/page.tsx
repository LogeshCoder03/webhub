import { createNotificationAction, deleteNotificationAction, updateNotificationAction } from "@/actions/notificationAction"
import AdminClient from "@/components/admin/AdminClient"
import { notificationsColumns } from "@/components/admin/columns"
import { Notification } from "@/lib/generated/prisma/client"
import { notificationInputFields } from "@/lib/inputFields"
import { getAllNotifications } from "@/services/notification.service"

const AdminNotificationPage = async() => {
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