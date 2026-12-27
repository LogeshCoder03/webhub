"use client";

import { useState, useTransition } from "react";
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
import { FieldGroup } from "../ui/field";
import { IconUpload } from "@tabler/icons-react";
import { Spinner } from "../ui/spinner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { Trash2Icon } from "lucide-react";
import DataTable from "./data-table";
import ModalField from "@/components/admin/ModalField";
import {usePathname, useRouter, useSearchParams} from "next/navigation";


interface Props<T> {
  data: any;
  filterName: string;
  fields: InputFieldType[];
  onDelete: (id: number) => Promise<any>;
  onUpdate: (id: number, rawData: T) => Promise<any>;
  onCreate: (payload: T) => Promise<any>;
  columns: ({ onSetId, onSetOperation, onUpdateData }: ColumnProps<T>) => any;
  totalPages:number
}

const AdminClient = <T,>({
  data,
  onDelete,
  onUpdate,
  columns,
  onCreate,
  filterName,
  fields,
    totalPages
}: Props<T>) => {
  const [isPending, startTransition] = useTransition();
  const [id, setId] = useState<number | null>(null);
  const [operation, setOperation] = useState<
    "delete" | "update" | "create" | null
  >(null);
  const router=useRouter();
  const pathName=usePathname()
  const searchParams=useSearchParams()
  const  pageNumber=searchParams.get("page")||1
  const handleChangePage=(pageNumber:number,pageSize:number)=>{
    const params=new URLSearchParams(searchParams.toString());
    params.set("page",String(pageNumber))
    params.set("page_size",String(pageSize))
    router.push(
        `${pathName}?${params.toString()}`
    )
  }

  const [payload, setPayload] = useState<T | null>(null);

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
    setPayload(null)
  };

  const handleCreate = async (payload: T) => {
    startTransition(async () => {
      const { isSuccess, message } = await onCreate(payload);
      toast.add({ title: message, type: isSuccess ? "success" : "error" });

      setOperation(null);
      setId(null);
    });
    setPayload(null)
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
    setPayload(newData);
  };

  const handleChangePayload = (key: keyof T, value: any) => {
    setPayload((prev) => ({ ...prev!, [key]: value }));
  };

  return (
    <div>
      <div className="flex justify-end items-center">
        <Button onClick={() => setOperation("create")}>Create</Button>
      </div>
      <DataTable
        data={data}
        columns={columns({
          onSetId: handleSetId,
          onUpdateData: handleUpdateData,
          onSetOperation: handleSetOperation,
        })}
        filter={filterName!}
        onChangePage={handleChangePage}
        pageCount={totalPages}
        pageNumber={Number(pageNumber)}
      />
      <Dialog open={operation === "update"} onOpenChange={handleClose}>
        <DialogContent className="h-96 overflow-hidden">
          <DialogHeader>
            <DialogTitle>Update</DialogTitle>
            <DialogDescription>
              Make sure your changes and click save to update the item
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-scroll  scrollbar-thumb-accent overflow-x-hidden">
            <FieldGroup className="ml-1">
              {fields.map((field, idx) => {
                return (
                  <ModalField
                    key={idx}
                    field={field}
                    data={payload}
                    onChange={handleChangePayload}
                  />
                );
              })}
            </FieldGroup>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                handleUpdate(payload!);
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
        <DialogContent className="h-96 w-full overflow-hidden">
          <DialogHeader>
            <DialogTitle>Create</DialogTitle>
            <DialogDescription>
              Enter the information below to add a new item
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-y-scroll scrollbar-thumb-accent overflow-x-hidden">
            <FieldGroup>
              {fields.map((field, idx) => {
                return (
                  <ModalField
                    key={idx}
                    field={field}
                    data={payload}
                    onChange={handleChangePayload}
                  />
                );
              })}
            </FieldGroup>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                handleCreate(payload!);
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
            <AlertDialogTitle>Delete item?</AlertDialogTitle>
            <AlertDialogDescription>
              {" "}
              Are you sure you want to delete this item? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="destructive" onClick={handleDelete}>
              {isPending ? (
                <>
                  <Spinner />
                  Deleting
                </>
              ) : (
                <>
                  <Trash2Icon />
                  Delete
                </>
              )}
            </Button>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminClient;
