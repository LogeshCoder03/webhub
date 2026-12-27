import { createTestimonialAction, deleteTestimonialAction, updateTestimonialAction } from '@/actions/testimonialActions'
import AdminClient from '@/components/admin/AdminClient'
import { testimonialsColumns } from '@/components/admin/columns'
import { getAllTestimonials } from '@/services/testimonial.service'
import { Testimonials } from '@/lib/generated/prisma/client'
import { testimonialsFields } from '@/lib/inputFields'

const AdminTestimonialPage = async({searchParams}:{searchParams:Promise<{page:number}>}) => {
    const {page}=await searchParams

    const data=await getAllTestimonials(page)
    return (
        <AdminClient<Testimonials>
        columns={testimonialsColumns}
        data={data.data}
        fields={testimonialsFields}
        filterName='id'
        onCreate={createTestimonialAction}
        onDelete={deleteTestimonialAction}
        onUpdate={updateTestimonialAction}
        totalPages={data.pagination.totalPages}
        />
    )
}

export default AdminTestimonialPage