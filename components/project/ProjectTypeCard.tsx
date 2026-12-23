"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";

const ProjectTypeCard = ({
  pType,
}: {
  pType: {
    title: string;
    description: string;
    icon: React.ReactNode;
    path: string;
  };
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
      onClick={() => router.push(`/select-service?type=${pType.path}`)}
    >
      <CardHeader>
        <CardTitle className="flex gap-2 items-center font-medium">
          {pType.icon}
          {pType.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="tracking-wide leading-relaxed text-muted-foreground">
          {pType.description}
        </CardDescription>
      </CardContent>
    </MyCard>
  );
};

export default ProjectTypeCard;
