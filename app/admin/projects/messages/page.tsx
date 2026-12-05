import { createMessageAction, deleteMessageAction, updateMessageAction } from '@/actions/messageAction'
import { auth } from '@/auth'
import AdminClient from '@/components/admin/AdminClient'
import { messagesColumns } from '@/components/admin/columns'
import { getAllMessages } from '@/services/messages.service'
import { Message } from '@/lib/generated/prisma/client'
import { messageInputFields } from '@/lib/inputFields'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

const AdminMessagesPage = async() => {
    await connection()
    const session=await auth()
    if (session?.user) {
        if (!session?.user.isSuperUser) {
            redirect('/')
        }
    }else{
        redirect('/login')
    }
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