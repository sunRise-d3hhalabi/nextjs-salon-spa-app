import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";

function HomePage() {
  return (
    <div className="flex flex-col gap-5 p-10">
      <h1>HomePage</h1>
      <Input placeholder="Enter your name" className="w-max" />
      <Button className="w-max">Test Button from Shadcn</Button>
    </div>
  );
}

export default HomePage;
