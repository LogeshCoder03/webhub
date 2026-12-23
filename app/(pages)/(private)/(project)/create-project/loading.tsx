import { Skeleton } from "@/components/ui/skeleton"

const CreateProjectLoading = () => {
  return (
    <div className="min-h-screen grid place-items-center">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-5 w-50 rounded-md" />
        <Skeleton className="h-4 w-80" />
        <div className="flex flex-col gap-8 py-6">
          <div className="space-y-2">
            <Skeleton className="h-2 w-20" />
            <Skeleton className="h-10 w-90" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-2 w-20" />
            <Skeleton className="h-20 w-90" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-2 w-20" />
            <Skeleton className="h-10 w-90" />
          </div>
          <div className="flex gap-4">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateProjectLoading