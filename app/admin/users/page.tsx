import { createUserAction, deleteUserAction, updateUserAction } from '@/actions/authActions'
import { auth } from '@/auth'
import AdminClient from '@/components/admin/AdminClient'
import { userColumns } from '@/components/admin/columns'
import { getAllUsers } from '@/services/auth.service'
import { User } from '@/lib/generated/prisma/client'
import { UserInputFields } from '@/lib/inputFields'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

const AdminUsersPage = async() => {
    await connection()
    const session=await auth()
    if (session?.user) {
        // @ts-ignore
        if (!session?.user.isSuperUser) {
            redirect('/')
        }
    }else{
        redirect('/login')
    }
    const data=await getAllUsers()
    return (
        <AdminClient<User>
        columns={userColumns}
        data={data}
        fields={UserInputFields}
        filterName='id'
        onCreate={createUserAction}
        onDelete={deleteUserAction}
        onUpdate={updateUserAction}
        />
    )
}

export default AdminUsersPage