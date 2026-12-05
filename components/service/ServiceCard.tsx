"use client";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export type ServiceType = {
  name: string;
  description: string;
  icon: React.ReactNode;
  query?: string;
};

const ServiceCard = ({
  service,
  projectType,
}: {
  service: ServiceType;
  projectType: string;
}) => {
  const router = useRouter();

  return (
    <Card
      className="max-w-md w-full"
      onClick={() =>
        router.push(
          `/create-project?type=${projectType}&service=${service.query}`,
        )
      }
    >
      <CardHeader className="">
        <CardTitle className="flex gap-2">
          <span className="text-primary">{service.icon}</span>
          {service.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="leading-relaxed tracking-wide ">
          {service.description}
        </CardDescription>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
