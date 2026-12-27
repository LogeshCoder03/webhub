import { Field, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import {InputFieldType} from "@/types/comman";

const ModalField = ({
                        field,
                        data,
                        onChange,
                    }: {
    field: InputFieldType;
    data: any;
    onChange: (key: any, value: any) => void;
}) => {
    return (
        <>
            {field.type === "input" ? (
                <Field>
                    <FieldLabel htmlFor={field.name}>{field.title}</FieldLabel>
                    <Input
                        name={field.name}
                        type={field.inputType}
                        value={data && data[field.name] ? data[field.name] : ""}
                        onChange={(e) => {
                            const value =
                                field.inputType === "number"
                                    ? Number(e.target.value)
                                    : e.target.value;
                            onChange(field.name, value);
                        }}
                    />
                </Field>
            ) : field.type === "fullInput" ? (
                <Field className="space-y-2 col-span-12">
                    <FieldLabel htmlFor={field.name}>{field.title}</FieldLabel>
                    <Input
                        name={field.name}
                        type={field.inputType}
                        value={data ? data[field.name] : ""}
                        onChange={(e) => {
                            const value =
                                field.inputType === "number"
                                    ? Number(e.target.value)
                                    : e.target.value;
                            onChange(field.name, value);
                        }}
                    />
                </Field>
            ) : field.type === "checkbox" ? (
                <Field className="flex items-center justify-center space-x-2">
                    <FieldLabel htmlFor={field.name}>{field.title}</FieldLabel>
                    <Checkbox
                        name={field.name}
                        checked={data && data[field.name] && data[field.name]}
                        onCheckedChange={(value) => {
                            onChange(field.name, value);
                        }}
                        className="h-5"
                    />
                </Field>
            ) : field.type === "textarea" ? (
                <Field className="space-y-2 col-span-12">
                    <FieldLabel htmlFor={field.name}>{field.title}</FieldLabel>
                    <Textarea
                        name={field.name}
                        value={data ? data[field.name] : ""}
                        onChange={(e) => {
                            onChange(field.name, e.target.value);
                        }}
                    />
                </Field>
            ) : field.type === "select" ? (
                <Field>
                    <FieldLabel htmlFor={field.name}>{field.title}</FieldLabel>
                    <Select
                        value={data && data[field.name] && data[field.name]}
                        onValueChange={(value) => onChange(field.name, value)}
                    >
                        <SelectTrigger id={field.name} className="w-full">
                            <SelectValue placeholder={field.title} />
                        </SelectTrigger>
                        <SelectContent>
                            {field.options?.map((option, idx) => (
                                <SelectItem key={idx} value={option}>
                                    {option}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>
            ) : (
                <></>
            )}
        </>
    );
};

export default ModalField