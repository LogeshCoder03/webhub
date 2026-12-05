import { createWebProjectAction, deleteWebProjectAction, updateWebProjectAction } from '@/actions/projectActions'
import { auth } from '@/auth'
import AdminClient from '@/components/admin/AdminClient'
import { webProjectColumns } from '@/components/admin/columns'
import { getAllWebProjects } from '@/services/project.service'
import { WebProjects } from '@/lib/generated/prisma/client'
import { webProjectFields } from '@/lib/inputFields'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

const AdminWebProjectPage = async() => {
    await connection()
    const session=await auth()
    if (session?.user) {
        if (!session?.user.isSuperUser) {
            redirect('/')
        }
    }else{
        redirect('/login')
    }
    const data=await getAllWebProjects()
    return (
        <AdminClient<WebProjects>
        columns={webProjectColumns}
        data={data}
        fields={webProjectFields}
        filterName='id'
        onCreate={createWebProjectAction}
        onDelete={deleteWebProjectAction}
        onUpdate={updateWebProjectAction}
        />
    )
}

export default AdminWebProjectPage