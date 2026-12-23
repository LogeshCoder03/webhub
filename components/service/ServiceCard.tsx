"use client";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { motion } from "motion/react";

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
  const MyCard = motion.create(Card);

  return (
    <MyCard
      className="max-w-md w-full cursor-pointer"
      whileTap={{
        scale: 0.95,
      }}
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        duration: 0.4,
        type: "spring",
      }}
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
    </MyCard>
  );
};

export default ServiceCard;
