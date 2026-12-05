import { createBlogAction, deleteBlogAction, updateBlogAction } from '@/actions/blogAction'
import { auth } from '@/auth'
import AdminClient from '@/components/admin/AdminClient'
import { blogColumns } from '@/components/admin/columns'
import { Blog } from '@/lib/generated/prisma/client'
import { blogFields } from '@/lib/inputFields'
import { getAllBlogs } from '@/services/blog.service'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

const AdminBlogPage = async() => {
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
    const data=await getAllBlogs()
    return (
        <AdminClient<Blog>
        columns={blogColumns}
        data={data}
        fields={blogFields}
        filterName='id'
        onDelete={deleteBlogAction}
        onUpdate={updateBlogAction}
        onCreate={createBlogAction}
        />
    )
}

export default AdminBlogPage