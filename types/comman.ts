export type NavItemsType={
    name:string
    link:string
}

export type ServiceType={
    name:string
    description:string
    icon:React.ReactNode
    query?:string
}

export type OurWorkType={
    name:string;
    description:string;
    icon:any
}
export interface ColumnProps<T>{
    onSetId:(id:number)=>void
    onSetOperation:(operation:"delete"|"update")=>void
    onUpdateData:(newData:T)=>void
}
export type InputFieldType={
    type:string
    inputType?:string,
    name:string
    title:string
    options?:any[]
}

export interface ProjectType{
    title:string
    description:string
    query:string
    icon:React.ComponentType<{className?:string}>
}

enum OtherServicesEnum{
    "mentorship",
    "learner",
    "supporter",
    "worker",
    "utils"
}

export type OtherProjectProps={
    service:OtherServicesEnum
}