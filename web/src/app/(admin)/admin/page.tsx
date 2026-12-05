"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";

export default function AdminDashboardPage() {
  const activeOrders = [
    {
      id: "ORD-9402",
      cake: "Chocolate Strawberry Cake (1kg)",
      customer: "Aarav Mehta",
      timeRemaining: "18 mins",
      stage: "Frosting & Glaze",
      temp: "4.2°C",
      rider: "Assigned (Samir)",
    },
    {
      id: "ORD-9403",
      cake: "85% Dark Chocolate Cake (2kg)",
      customer: "Priya Singhania",
      timeRemaining: "34 mins",
      stage: "Writing Cake Message",
      temp: "3.8°C",
      rider: "Waiting for Rider",
    },
    {
      id: "ORD-9404",
      cake: "Pistachio & Rose Cake",
      customer: "Farhan Merchant",
      timeRemaining: "42 mins",
      stage: "Chilling in Fridge",
      temp: "2.9°C",
      rider: "Rider on the Way",
    },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-6xl">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-[#786557]">Orders Today</span>
            <CardTitle className="text-3xl mt-1">28 Cakes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-emerald-700 font-medium">94% Delivered on Time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-[#786557]">Delivery Riders</span>
            <CardTitle className="text-3xl mt-1">6 Active Riders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[#786557]">Avg Delivery Box Temp: 3.6°C</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs uppercase font-bold tracking-wider text-[#786557]">Cake Messages</span>
            <CardTitle className="text-3xl mt-1">14 Pending Check</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[#971739] font-medium">Handwritten icing notes</p>
          </CardContent>
        </Card>
      </div>

      {/* Live Order Kanban Table */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#2A1E17]">
              Live Kitchen &amp; Delivery Queue
            </h2>
            <p className="font-sans text-sm text-[#786557]">
              Track cake prep, box temperature, and rider pickup status.
            </p>
          </div>
          <Button variant="default" size="sm">
            Refresh Orders
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Cake</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Kitchen Stage</TableHead>
              <TableHead>Box Temp</TableHead>
              <TableHead>Rider Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-bold">{order.id}</TableCell>
                <TableCell>{order.cake}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{order.stage}</Badge>
                </TableCell>
                <TableCell className="text-emerald-700 font-bold">{order.temp}</TableCell>
                <TableCell>{order.rider}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="xs">
                    View Order
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
