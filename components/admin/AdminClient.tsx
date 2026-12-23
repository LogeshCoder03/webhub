"use client";

import {
  useState,
  useTransition,
} from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "../ui/button";
import { ColumnProps, InputFieldType } from "@/types/comman";
import { toast } from "../ui/toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Field, FieldGroup, FieldLabel } from "../ui/field";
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
import { IconUpload } from "@tabler/icons-react";
import { Spinner } from "../ui/spinner";
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";
import { Trash2Icon } from "lucide-react";
import DataTable from "./data-table";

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
        <Field className="flex items-center justify-center space-x-2 col-span-12 md:col-span-4">
          <FieldLabel htmlFor={field.name}>{field.title}</FieldLabel>
          <Checkbox
            name={field.name}
            checked={data && data[field.name] && data[field.name]}
            onCheckedChange={(value) => {
              onChange(field.name, value);
            }}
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

interface Props<T> {
  data: any;
  filterName: string;
  fields: InputFieldType[];
  onDelete: (id: number) => Promise<any>;
  onUpdate: (id: number, rawData: T) => Promise<any>;
  onCreate: (payload: T) => Promise<any>;
  columns: ({
    onSetId,
    onSetOperation,
    onUpdateData,
  }: ColumnProps<T>) => any;
}

const AdminClient = <T,>({
  data,
  onDelete,
  onUpdate,
  columns,
  onCreate,
  filterName,
  fields,
}: Props<T>) => {
  const [isPending, startTransition] = useTransition();
  const [id, setId] = useState<number | null>(null);
  const [operation, setOperation] = useState<
    "delete" | "update" | "create" | null
  >(null);
  const [updateData, setUpdateData] = useState<T | null>(null);
  const handleDelete = async () => {
    startTransition(async () => {
      const { isSuccess, message } = await onDelete(id!);
      toast.add({ title: message, type: isSuccess ? "success" : "error" });
      setOperation(null);
      setId(null);
    });
  };
  const handleUpdate = async (payload: T) => {
    startTransition(async () => {
      const { isSuccess, message } = await onUpdate(id!, payload);
      toast.add({ title: message, type: isSuccess ? "success" : "error" });

      setOperation(null);
      setId(null);
    });
  };
  const handleCreate = async (payload: T) => {
    startTransition(async () => {
      const { isSuccess, message } = await onCreate(payload);
      toast.add({ title: message, type: isSuccess ? "success" : "error" });

      setOperation(null);
      setId(null);
    });
  };
  const handleClose = () => {
    setOperation(null);
    setId(null);
  };
  const handleSetId = (id: number) => {
    setId(id);
  };
  const handleSetOperation = (operation: "delete" | "update" | "create") => {
    setOperation(operation);
  };
  const handleUpdateData = (newData: T) => {
    setUpdateData(newData);
  };

  const handleChangePayload = (key: keyof T, value: any) => {
    setUpdateData((prev) => ({ ...prev!, [key]: value }));
  };

  return (
    <div>
      <div className="flex justify-end items-center">
        <Button onClick={() => setOperation("create")}>Create</Button>
      </div>
      <DataTable
        data={data!}
        columns={columns({
          onSetId: handleSetId,
          onUpdateData: handleUpdateData,
          onSetOperation: handleSetOperation,
        })}
        filter={filterName!}
      />
      <Dialog open={operation === "update"} onOpenChange={handleClose}>
        <DialogContent className="h-96 scrollbar-thumb-accent overflow-y-scroll">
          <DialogHeader>
            <DialogTitle>Update</DialogTitle>
            <DialogDescription>
              Make sure your changes and click save to update the item
            </DialogDescription>
          </DialogHeader>
          <div className="">
            <FieldGroup>
              {fields.map((field, idx) => {
                return (
                  <ModalField
                    key={idx}
                    field={field}
                    data={updateData}
                    onChange={handleChangePayload}
                  />
                );
              })}
            </FieldGroup>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                handleUpdate(updateData!);
              }}
            >
              <IconUpload className="text-text" />
              {isPending ? (
                <>
                  <Spinner />
                  {operation?.slice(0, operation.length - 1) + "ing"}
                </>
              ) : (
                operation
              )}
            </Button>
            <Button onClick={handleClose} variant="outline">
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={operation === "create"} onOpenChange={handleClose}>
        <DialogContent className="h-96 overflow-y-scroll scrollbar-thumb-accent">
          <DialogHeader>
            <DialogTitle>Create</DialogTitle>
            <DialogDescription>
              Enter the information below to add a new item
            </DialogDescription>
          </DialogHeader>
          <div>
            <FieldGroup>
              {fields.map((field, idx) => {
                return (
                  <ModalField
                    key={idx}
                    field={field}
                    data={updateData}
                    onChange={handleChangePayload}
                  />
                );
              })}
            </FieldGroup>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                handleCreate(updateData!);
              }}
            >
              <IconUpload className="text-text" />
              {isPending ? (
                <>
                  <Spinner />
                  {operation?.slice(0, operation.length - 1) + "ing"}
                </>
              ) : (
                operation
              )}
            </Button>
            <Button onClick={handleClose} variant="outline">
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <AlertDialog open={operation === "delete"} onOpenChange={handleClose}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle></AlertDialogTitle>
                <AlertDialogDescription></AlertDialogDescription>
                <AlertDialogFooter>
                    <Button variant="destructive" onClick={handleDelete}>{isPending?<><Spinner/>Deleting</>:<><Trash2Icon/>Delete</>}</Button>
                </AlertDialogFooter>
            </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminClient;
