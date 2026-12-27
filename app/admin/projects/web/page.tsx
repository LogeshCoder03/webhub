import { createWebProjectAction, deleteWebProjectAction, updateWebProjectAction } from '@/actions/projectActions'
import AdminClient from '@/components/admin/AdminClient'
import { webProjectColumns } from '@/components/admin/columns'
import { getAllWebProjects } from '@/services/project.service'
import { WebProjects } from '@/lib/generated/prisma/client'
import { webProjectFields } from '@/lib/inputFields'

const AdminWebProjectPage = async({searchParams}:{searchParams:Promise<{page:number}>}) => {
    const {page}=await searchParams

    const data=await getAllWebProjects(page)
    return (
        <AdminClient<WebProjects>
        columns={webProjectColumns}
        data={data.data}
        fields={webProjectFields}
        filterName='id'
        onCreate={createWebProjectAction}
        onDelete={deleteWebProjectAction}
        onUpdate={updateWebProjectAction}
        totalPages={data.pagination.totalPages}

        />
    )
}

export default AdminWebProjectPage