import React from "react";
import { Card, CardContent, CardHeader } from "@heroui/react"; // HeroUI v3 import

export default function StatCard({ icon: Icon, title, value }) {
  return (
    // HeroUI Card এর ডিফল্ট ভেরিয়েন্ট বা কাস্টম স্টাইল
    <Card className="border border-white/10 bg-[#18181b] shadow-none">
      <CardHeader className="pb-0">
        <div className="bg-white/5 p-2 rounded-lg w-fit">
          <Icon size={24} className="text-white" />
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <p className="text-sm text-gray-400">{title}</p>
        <h3 className="text-3xl font-bold text-white mt-1">{value}</h3>
      </CardContent>
    </Card>
  );
}