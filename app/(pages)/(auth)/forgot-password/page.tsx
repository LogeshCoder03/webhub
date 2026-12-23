'use client'
import { forgotPasswordAction } from '@/actions/authActions'
import { Button } from '@/components/ui/button'
import { FieldGroup,FieldLabel,FieldTitle,FieldSeparator,FieldSet,Field,FieldLegend } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { toast } from '@/components/ui/toast'

const ForgotPassword = () => {
    const formAction=async(formData:FormData)=>{
        const result=await forgotPasswordAction(formData)
        result.isSuccess?toast.add({title:result.message,type:"success"}):toast.add({title:result.message,type:"error"})
    }
    return (
        <div className='h-screen w-full flex items-center justify-center'>
            <form className='max-w-md w-full border px-4 py-4 rounded' action={formAction}>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>
                            <FieldTitle>Forgot Password</FieldTitle>
                        </FieldLegend>
                        <FieldSeparator/>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor='email'>Email</FieldLabel>
                                <Input name="email"/>
                            </Field>
                        </FieldGroup>
                        <FieldGroup>
                            <Button>Reset Password</Button>
                        </FieldGroup>
                    </FieldSet>
                </FieldGroup>
            </form>
        </div>
    )
}

export default ForgotPassword