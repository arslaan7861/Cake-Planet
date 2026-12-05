"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function VitrineCatalogPage() {
  const cakes = [
    {
      id: "opera-framboise",
      title: "Dark Chocolate & Strawberry Cake",
      flavor: "Almond Sponge • Espresso • 70% Dark Chocolate",
      price: "₹2,850",
      eggless: true,
      servings: "Serves 6–8",
    },
    {
      id: "pistachio-relais",
      title: "Pistachio & Rose Cream Cake",
      flavor: "Roasted Pistachio • Rose Cream • Raspberry Glaze",
      price: "₹3,200",
      eggless: true,
      servings: "Serves 8–10",
    },
    {
      id: "saint-honore",
      title: "Madagascar Vanilla Cream Cake",
      flavor: "Caramelized Pastry • Cream Puffs • Whipped Vanilla",
      price: "₹2,100",
      eggless: false,
      servings: "Serves 4–6",
    },
    {
      id: "grand-cru-noir",
      title: "85% Dark Chocolate Truffle Cake",
      flavor: "Rich Dark Mousse • Roasted Hazelnut Crunch",
      price: "₹4,500",
      eggless: true,
      servings: "Serves 10–12",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10 flex flex-col gap-3">
        <Badge variant="gold" className="w-fit">
          Fresh Cake Menu
        </Badge>
        <h1 className="font-serif text-4xl font-medium tracking-tight text-[#2A1E17] md:text-5xl">
          Celebration &amp; Seasonal Cakes
        </h1>
        <p className="max-w-2xl font-sans text-base text-[#786557]">
          Every cake is baked to order, kept chilled at 4°C, and delivered in protective insulated boxes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cakes.map((cake) => (
          <Card key={cake.id} className="flex flex-col justify-between">
            <div className="aspect-[4/3] w-full bg-[#F2ECE1] p-6 flex flex-col items-center justify-center text-center">
              <span className="font-serif text-xl font-medium text-[#971739]">{cake.title}</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#786557] mt-1">{cake.servings}</span>
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                {cake.eggless ? (
                  <Badge variant="eggless">Eggless</Badge>
                ) : (
                  <Badge variant="egg">Contains Egg</Badge>
                )}
                <span className="font-bold tabular-nums text-[#2A1E17]">{cake.price}</span>
              </div>
              <CardTitle className="text-xl mt-2">{cake.title}</CardTitle>
              <CardDescription className="text-xs">{cake.flavor}</CardDescription>
            </CardHeader>
            <CardFooter className="pt-0">
              <Button size="sm" className="w-full">
                Order for Today
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
}
