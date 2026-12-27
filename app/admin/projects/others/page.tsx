import { createOtherProjectAction, deleteOtherProjectAction, updateOtherProjectAction } from '@/actions/projectActions'
import AdminClient from '@/components/admin/AdminClient'
import { otherProjectColumns } from '@/components/admin/columns'
import { getAllOtherProjects } from '@/services/project.service'
import { OtherProjects } from '@/lib/generated/prisma/client'
import { otherProjectFields } from '@/lib/inputFields'

const AdminOtherProjectPage = async({searchParams}:{searchParams:Promise<{page:number}>}) => {
    const {page}=await searchParams

    const data=await getAllOtherProjects(page)
    console.log(data)

    return (
        <AdminClient<OtherProjects>
        columns={otherProjectColumns}
        data={data.data}
        fields={otherProjectFields}
        filterName='id'
        onCreate={createOtherProjectAction}
        onDelete={deleteOtherProjectAction}
        onUpdate={updateOtherProjectAction}
        totalPages={data.pagination.totalPages}

        />
    )
}

export default AdminOtherProjectPage