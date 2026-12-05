import { createOtherProjectAction, deleteOtherProjectAction, updateOtherProjectAction } from '@/actions/projectActions'
import { auth } from '@/auth'
import AdminClient from '@/components/admin/AdminClient'
import { otherProjectColumns } from '@/components/admin/columns'
import { getAllOtherProjects } from '@/services/project.service'
import { OtherProjects } from '@/lib/generated/prisma/client'
import { otherProjectFields } from '@/lib/inputFields'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

const AdminOtherProjectPage = async() => {
    await connection()
    const session=await auth()
    if (session?.user) {
        if (!session?.user.isSuperUser) {
            redirect('/')
        }
    }else{
        redirect('/login')
    }
    const data=await getAllOtherProjects()
    return (
        <AdminClient<OtherProjects>
        columns={otherProjectColumns}
        data={data}
        fields={otherProjectFields}
        filterName='id'
        onCreate={createOtherProjectAction}
        onDelete={deleteOtherProjectAction}
        onUpdate={updateOtherProjectAction}
        />
    )
}

export default AdminOtherProjectPage