import { createTestimonialAction, deleteTestimonialAction, updateTestimonialAction } from '@/actions/testimonialActions'
import { auth } from '@/auth'
import AdminClient from '@/components/admin/AdminClient'
import { testimonialsColumns } from '@/components/admin/columns'
import { getAllTestimonials } from '@/services/testimonial.service'
import { Testimonials } from '@/lib/generated/prisma/client'
import { testimonialsFields } from '@/lib/inputFields'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

const AdminTestimonialPage = async() => {
    const data=await getAllTestimonials()
    return (
        <AdminClient<Testimonials>
        columns={testimonialsColumns}
        data={data}
        fields={testimonialsFields}
        filterName='id'
        onCreate={createTestimonialAction}
        onDelete={deleteTestimonialAction}
        onUpdate={updateTestimonialAction}
        />
    )
}

export default AdminTestimonialPage