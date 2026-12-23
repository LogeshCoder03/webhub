import { createUserAction, deleteUserAction, updateUserAction } from '@/actions/authActions'
import AdminClient from '@/components/admin/AdminClient'
import { userColumns } from '@/components/admin/columns'
import { getAllUsers } from '@/services/auth.service'
import { User } from '@/lib/generated/prisma/client'
import { UserInputFields } from '@/lib/inputFields'


const AdminUsersPage = async() => {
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