import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface AppCardProps {
  title: string;
  description: string;
  image: string;
  serviceName: string;
  time: string;
}

export default function AppCard({
  title,
  description,
  image,
  serviceName,
  time,
}: AppCardProps) {
  return (
    <Card className="h-full flex flex-col  pt-0 rounded-sm">
      {/* <Avatar>
          <AvatarImage src={image} />
          <AvatarFallback></AvatarFallback>
        </Avatar> */}
      <div className="w-full h-48 relative overflow-hidden">
        <Image
          alt="App Image"
          src={image}
          width={48}
          height={48}
          className="object-cover w-full fill"
        />
      </div>
      <div className=" flex gap-2 items-center  px-2  ">
        <span className="bg-brand-accent inline-block px-2 py-2 rounded-sm text-sm font-semibold">
          {serviceName}
        </span>
        <span>{time}</span>
      </div>
      {/* <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>{serviceName}</CardAction> */}

      <CardContent className="flex flex-col flex-1 h-full">
        <div className="flex flex-col space-y-2 mb-6">
          <h3 className="text-lg font-bold mb-2">{title}</h3>
          <p>{description}</p>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <Button variant="outline">Read more</Button>
        </div>
      </CardContent>
    </Card>
  );
}
