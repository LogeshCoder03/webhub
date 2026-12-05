"use client";
import { ArrowUpDown, MoreHorizontal, Verified } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import {
  Blog,
  Message,
  Notification,
  OtherProjects,
  Testimonials,
  User,
  WebProjects,
} from "@/lib/generated/prisma/client";
import { IconCancel } from "@tabler/icons-react";
import Link from "next/link";
import { ColumnProps } from "@/types/comman";
import {} from "@tanstack/react-table";
import { DataTableFeatures } from "./data-table-features";

const ActionColumn = ({
  handleDelete,
  handleUpdate,
}: {
  handleDelete: () => void;
  handleUpdate: () => void;
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal />
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleDelete}>Delete</DropdownMenuItem>
        <DropdownMenuItem onClick={handleUpdate}>Update</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// const SelectColumn=()=>{
//     return
// }

const userColumnHelper = createColumnHelper<DataTableFeatures, User>();
const webProjectColumnHelper = createColumnHelper<
  DataTableFeatures,
  WebProjects
>();
const otherProjectColumnHelper = createColumnHelper<
  DataTableFeatures,
  OtherProjects
>();
const testimonialColumnHelper = createColumnHelper<
  DataTableFeatures,
  Testimonials
>();
const notificationColumnHelper = createColumnHelper<
  DataTableFeatures,
  Notification
>();
const blogColumnHelper = createColumnHelper<DataTableFeatures, Blog>();
const messageColumnHelper = createColumnHelper<DataTableFeatures, Message>();

export const userColumns = ({
  onSetId,
  onSetOperation,
  onUpdateData,
}: ColumnProps<User>) => {
  const columns = userColumnHelper.columns([
    userColumnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            ((table.getIsSomePageRowsSelected() && "indeterminate") as boolean)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    userColumnHelper.accessor("id", { header: "ID" }),
    userColumnHelper.accessor("username", {
      header: "Username",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("username")}</div>
      ),
    }),
    userColumnHelper.accessor("isActive", {
      header: "Active",
      cell({ row }) {
        const value = row.getValue("isActive");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    userColumnHelper.accessor("isAdmin", {
      header: "Admin",
      cell({ row }) {
        const value = row.getValue("isAdmin");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    userColumnHelper.accessor("isSuperUser", {
      header: "Superuser",
      cell({ row }) {
        const value = row.getValue("isSuperUser");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    userColumnHelper.accessor("email", {
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Email
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("email")}</div>
      ),
    }),
    userColumnHelper.accessor("joinedAt", {
      header: "JoinedAt",
      cell: ({ row }) => {
        const date = new Date(row.getValue("joinedAt"));
        return <div>{date.toDateString()}</div>;
      },
    }),
    userColumnHelper.display({
      id: "actions",
      header: "Action",
      // enableHiding: true,
      cell({ row }) {
        const data = row.original;

        return (
          <ActionColumn
            handleUpdate={() => {
              onSetOperation("update");
              onSetId(data.id);
              onUpdateData(data);
            }}
            handleDelete={() => {
              onSetOperation("delete");
              onSetId(data.id);
            }}
          />
        );
      },
    }),
  ]);
  return columns;
};

export const webProjectColumns = ({
  onSetId,
  onSetOperation,
  onUpdateData,
}: ColumnProps<WebProjects>) => {
  const columns = webProjectColumnHelper.columns([
    webProjectColumnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            ((table.getIsSomePageRowsSelected() && "indeterminate") as boolean)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    webProjectColumnHelper.accessor("id", { header: "ID" }),
    webProjectColumnHelper.accessor("name", {
      header: "Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("name")}</div>
      ),
    }),
    webProjectColumnHelper.accessor("isVerified", {
      header: "IsVerified",
      cell({ row }) {
        const value = row.getValue("isVerified");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    webProjectColumnHelper.accessor("projectType", {
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Project Type
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("projectType")}</div>
      ),
    }),
    webProjectColumnHelper.accessor("createdAt", {
      header: "CreatedAt",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt"));
        return <div>{date.toDateString()}</div>;
      },
    }),
    webProjectColumnHelper.accessor("frontendTech", { header: "Frontend" }),
    webProjectColumnHelper.accessor("mobileFrontend", { header: "MobileFrontend" }),
    webProjectColumnHelper.accessor("backendTech", { header: "Backend" }),
    webProjectColumnHelper.accessor("database", { header: "Database" }),
    webProjectColumnHelper.accessor("description", { header: "Description" }),
    webProjectColumnHelper.accessor("model", { header: "Model" }),
    webProjectColumnHelper.accessor("language", { header: "Language" }),
    webProjectColumnHelper.accessor("price", {
      header: () => <div className="text-right">Price</div>,
      cell: ({ row }) => {
        const price = parseFloat(row.getValue("price"));

        // Format the price as a dollar price
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(price);

        return <div className="text-right font-medium">{formatted}</div>;
      },
    }),
    webProjectColumnHelper.display({
      id: "actions",
      header: "Action",
      enableHiding: true,
      cell({ row }) {
        const data = row.original;

        return (
          <ActionColumn
            handleUpdate={() => {
              onSetOperation("update");
              onSetId(data.id);
              onUpdateData(data);
            }}
            handleDelete={() => {
              onSetOperation("delete");
              onSetId(data.id);
            }}
          />
        );
      },
    }),
  ]);
  return columns;
};

export const otherProjectColumns = ({
  onSetId,
  onSetOperation,
  onUpdateData,
}: ColumnProps<OtherProjects>) => {
  const columns = otherProjectColumnHelper.columns([
    otherProjectColumnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            ((table.getIsSomePageRowsSelected() && "indeterminate") as boolean)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    otherProjectColumnHelper.accessor("id", { header: "ID" }),
    otherProjectColumnHelper.accessor("projectName", {
      header: "Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("projectName")}</div>
      ),
    }),
    otherProjectColumnHelper.accessor("isVerified", {
      header: "isVerified",
      cell({ row }) {
        const value = row.getValue("isVerified");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    otherProjectColumnHelper.accessor("projectType", {
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Project Type
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("projectType")}</div>
      ),
    }),
    otherProjectColumnHelper.accessor("createdAt", {
      header: "CreatedAt",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt"));
        return <div>{date.toDateString()}</div>;
      },
    }),
    otherProjectColumnHelper.accessor("TaskType", { header: "Task" }),
    otherProjectColumnHelper.accessor("domain", { header: "Domain" }),
    otherProjectColumnHelper.accessor("progress", { header: "Progress" }),
    otherProjectColumnHelper.accessor("description", { header: "Description" }),
    otherProjectColumnHelper.accessor("model", { header: "Model" }),
    otherProjectColumnHelper.accessor("price", {
      header: () => <div className="text-right">Price</div>,
      cell: ({ row }) => {
        const price = parseFloat(row.getValue("price"));

        // Format the price as a dollar price
        const formatted = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(price);

        return <div className="text-right font-medium">{formatted}</div>;
      },
    }),
    otherProjectColumnHelper.display({
      id: "actions",
      header: "Action",
      enableHiding: true,
      cell({ row }) {
        const data = row.original;

        return (
          <ActionColumn
            handleUpdate={() => {
              onSetOperation("update");
              onSetId(data.id);
              onUpdateData(data);
            }}
            handleDelete={() => {
              onSetOperation("delete");
              onSetId(data.id);
            }}
          />
        );
      },
    }),
  ]);
  return columns;
};

export const testimonialsColumns = ({
  onSetId,
  onSetOperation,
  onUpdateData,
}: ColumnProps<Testimonials>) => {
  const columns = testimonialColumnHelper.columns([
    testimonialColumnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            ((table.getIsSomePageRowsSelected() && "indeterminate") as boolean)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    testimonialColumnHelper.accessor("id", { header: "ID" }),
    testimonialColumnHelper.accessor("message", {
      header: "Message",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("message")}</div>
      ),
    }),
    testimonialColumnHelper.accessor("isApproved", {
      header: "isApproved",
      cell({ row }) {
        const value = row.getValue("isApproved");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    testimonialColumnHelper.accessor("createdAt", {
      header: "CreatedAt",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt"));
        return <div>{date.toDateString()}</div>;
      },
    }),
    testimonialColumnHelper.accessor("ratings", { header: "Rating" }),
    testimonialColumnHelper.accessor("userId", { header: "User" }),
    testimonialColumnHelper.display({
      id: "actions",
      header: "Action",
      enableHiding: true,
      cell({ row }) {
        const data = row.original;

        return (
          <ActionColumn
            handleUpdate={() => {
              onSetOperation("update");
              onSetId(data.id);
              onUpdateData(data);
            }}
            handleDelete={() => {
              onSetOperation("delete");
              onSetId(data.id);
            }}
          />
        );
      },
    }),
  ]);
  return columns;
};

export const notificationsColumns = ({
  onSetId,
  onSetOperation,
  onUpdateData,
}: ColumnProps<Notification>) => {
  const columns = notificationColumnHelper.columns([
    notificationColumnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            ((table.getIsSomePageRowsSelected() && "indeterminate") as boolean)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    notificationColumnHelper.accessor("id", { header: "ID" }),
    notificationColumnHelper.accessor("title", {
      header: "Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("title")}</div>
      ),
    }),
    notificationColumnHelper.accessor("isRead", {
      header: "Active",
      cell({ row }) {
        const value = row.getValue("isRead");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    notificationColumnHelper.accessor("createdAt", {
      header: "CreatedAt",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt"));
        return <div>{date.toDateString()}</div>;
      },
    }),
    notificationColumnHelper.accessor("type", {
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Type
            <ArrowUpDown />
          </Button>
        );
      },
    }),
    notificationColumnHelper.accessor("message", { header: "Message" }),
    notificationColumnHelper.accessor("userId", { header: "User" }),
  ]);
  return columns;
};

export const blogColumns = ({
  onSetId,
  onSetOperation,
  onUpdateData,
}: ColumnProps<Blog>) => {
  const columns = blogColumnHelper.columns([
    blogColumnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            ((table.getIsSomePageRowsSelected() && "indeterminate") as boolean)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    blogColumnHelper.accessor("id", { header: "ID" }),
    blogColumnHelper.accessor("title", {
      header: "Title",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("title")}</div>
      ),
    }),
    blogColumnHelper.accessor("isPublished", {
      header: "isPublished",
      cell({ row }) {
        const value = row.getValue("isPublished");
        return (
          <div className="">
            {value === true ? (
              <Verified className="text-green-500" />
            ) : (
              <IconCancel />
            )}
          </div>
        );
      },
    }),
    blogColumnHelper.accessor("createdAt", {
      header: "CreatedAt",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt"));
        return <div>{date.toDateString()}</div>;
      },
    }),
    blogColumnHelper.accessor("category", {
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Category
            <ArrowUpDown />
          </Button>
        );
      },
    }),
    blogColumnHelper.accessor("description", { header: "Description" }),
    blogColumnHelper.accessor("userId", { header: "User" }),
    blogColumnHelper.display({
      id: "actions",
      header: "Action",
      enableHiding: true,
      cell({ row }) {
        const data = row.original;

        return (
          <ActionColumn
            handleUpdate={() => {
              onSetOperation("update");
              onSetId(data.id);
              onUpdateData(data);
            }}
            handleDelete={() => {
              onSetOperation("delete");
              onSetId(data.id);
            }}
          />
        );
      },
    }),
  ]);
  return columns;
};

export const messagesColumns = ({
  onSetId,
  onSetOperation,
  onUpdateData,
}: ColumnProps<Message>) => {
  const columns = messageColumnHelper.columns([
    messageColumnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            ((table.getIsSomePageRowsSelected() && "indeterminate") as boolean)
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    }),
    messageColumnHelper.accessor("id", { header: "ID" }),
    messageColumnHelper.accessor("text", {
      header: "Text",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("text")}</div>
      ),
    }),
    messageColumnHelper.accessor("createdAt", {
      header: "CreatedAt",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt"));
        return <div>{date.toDateString()}</div>;
      },
    }),
    messageColumnHelper.accessor("senderId", {
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Sender
            <ArrowUpDown />
          </Button>
        );
      },
    }),
    messageColumnHelper.accessor("webProjectKey", { header: "WebProjectKey" }),
    messageColumnHelper.accessor("otherProjectKey", { header: "OtherProjectKey" }),
    messageColumnHelper.display({
      id: "actions",
      header: "Action",
      enableHiding: true,
      cell({ row }) {
        const data = row.original;

        return (
          <ActionColumn
            handleUpdate={() => {
              onSetOperation("update");
              onSetId(data.id);
              onUpdateData(data);
            }}
            handleDelete={() => {
              onSetOperation("delete");
              onSetId(data.id);
            }}
          />
        );
      },
    }),
  ]);
  return columns;
};
