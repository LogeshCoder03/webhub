import { createMessageAction, deleteMessageAction, updateMessageAction } from '@/actions/messageAction'
import AdminClient from '@/components/admin/AdminClient'
import { messagesColumns } from '@/components/admin/columns'
import { getAllMessages } from '@/services/messages.service'
import { Message } from '@/lib/generated/prisma/client'
import { messageInputFields } from '@/lib/inputFields'

const AdminMessagesPage = async({searchParams}:{searchParams:Promise<{page:number}>}) => {
    const {page}=await searchParams

    const data=await getAllMessages(page)
    return (
        <AdminClient<Message>
        columns={messagesColumns}
        data={data.data}
        fields={messageInputFields}
        filterName='id'
        onCreate={createMessageAction}
        onDelete={deleteMessageAction}
        onUpdate={updateMessageAction}
        totalPages={data.pagination.totalPages}

        />
    )
}

export default AdminMessagesPage