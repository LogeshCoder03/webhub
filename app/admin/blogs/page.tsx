import { createBlogAction, deleteBlogAction, updateBlogAction } from '@/actions/blogAction'
import AdminClient from '@/components/admin/AdminClient'
import { blogColumns } from '@/components/admin/columns'
import { Blog } from '@/lib/generated/prisma/client'
import { blogFields } from '@/lib/inputFields'
import { getAllBlogs } from '@/services/blog.service'

const AdminBlogPage = async({searchParams}:{searchParams:Promise<{page:number}>}) => {
    const {page}=await searchParams

    const data=await getAllBlogs(page)
    return (
        <AdminClient<Blog>
        columns={blogColumns}
        data={data.data}
        fields={blogFields}
        filterName='id'
        onDelete={deleteBlogAction}
        onUpdate={updateBlogAction}
        onCreate={createBlogAction}
        totalPages={data.pagination.totalPages}

        />
    )
}

export default AdminBlogPage