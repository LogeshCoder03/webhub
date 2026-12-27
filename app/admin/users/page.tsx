import { createUserAction, deleteUserAction, updateUserAction } from '@/actions/authActions'
import AdminClient from '@/components/admin/AdminClient'
import { userColumns } from '@/components/admin/columns'
import { getAllUsers } from '@/services/auth.service'
import { User } from '@/lib/generated/prisma/client'
import { UserInputFields } from '@/lib/inputFields'


const AdminUsersPage = async({searchParams}:{searchParams:Promise<{page:number}>}) => {
    const {page}=await searchParams
    const data=await getAllUsers(page)
    return (
        <AdminClient<User>
        columns={userColumns}
        data={data.data}
        fields={UserInputFields}
        filterName='id'
        onCreate={createUserAction}
        onDelete={deleteUserAction}
        onUpdate={updateUserAction}
        totalPages={data.pagination.totalPages}
        />
    )
}

export default AdminUsersPage