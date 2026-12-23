import { createWebProjectAction, deleteWebProjectAction, updateWebProjectAction } from '@/actions/projectActions'
import AdminClient from '@/components/admin/AdminClient'
import { webProjectColumns } from '@/components/admin/columns'
import { getAllWebProjects } from '@/services/project.service'
import { WebProjects } from '@/lib/generated/prisma/client'
import { webProjectFields } from '@/lib/inputFields'

const AdminWebProjectPage = async() => {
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