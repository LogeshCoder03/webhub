import { createMessageAction, deleteMessageAction, updateMessageAction } from '@/actions/messageAction'
import AdminClient from '@/components/admin/AdminClient'
import { messagesColumns } from '@/components/admin/columns'
import { getAllMessages } from '@/services/messages.service'
import { Message } from '@/lib/generated/prisma/client'
import { messageInputFields } from '@/lib/inputFields'

const AdminMessagesPage = async() => {
    const data=await getAllMessages()
    return (
        <AdminClient<Message>
        columns={messagesColumns}
        data={data}
        fields={messageInputFields}
        filterName='id'
        onCreate={createMessageAction}
        onDelete={deleteMessageAction}
        onUpdate={updateMessageAction}
        />
    )
}

export default AdminMessagesPage