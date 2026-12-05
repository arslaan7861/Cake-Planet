"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function UiRefShowcasePage() {
  const [selectedCity, setSelectedCity] = useState("mumbai-bandra");

  return (
    <div className="min-h-screen bg-[#FDF9F1] text-[#2A1E17] pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-[rgba(69,52,41,0.08)] bg-[#FDFBF7]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-serif text-2xl font-bold text-[#971739] hover:opacity-90">
              Cake Planet
            </Link>
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#786557]">
              UI Design System & Component Reference
            </span>
          </div>
          <Link href="/">
            <Button variant="outline" size="sm">
              Back to Storefront
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pt-10">
        {/* Intro Banner */}
        <div className="mb-12">
          <Badge variant="gold" className="mb-3">
            Atelier Design Verification
          </Badge>
          <h1 className="font-serif text-4xl font-medium tracking-tight text-[#2A1E17] md:text-5xl">
            Cake Planet Component Reference
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-base text-[#786557]">
            This reference page inspects all de-styled & restyled Shadcn components. No generic zinc grays, no clinical boxy borders, and zero cold black drop shadows. All surfaces adhere to Chantilly cream, warm parchment, and roasted cocoa solids.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {/* 1. BUTTONS */}
          <section className="flex flex-col gap-6">
            <div className="border-b border-[rgba(69,52,41,0.08)] pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#2A1E17]">
                1. Buttons (50px Pill & Culinary Variants)
              </h2>
              <p className="font-sans text-sm text-[#786557]">
                Full pill geometry with 50px hit dimension, 0.04em uppercase tracking, and ambient cocoa glow.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="default">Primary (Raspberry Ganache)</Button>
              <Button variant="secondary">Secondary (Biscuit)</Button>
              <Button variant="outline">Outlined (Cocoa Solid)</Button>
              <Button variant="pistachio">Pistachio Freshness</Button>
              <Button variant="gold">Gold (Chef Curation)</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="destructive">Destructive</Button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#786557] mr-2">Sizes:</span>
              <Button size="lg">Large 56px</Button>
              <Button size="default">Default 50px</Button>
              <Button size="sm">Small 38px</Button>
              <Button size="xs">Micro 32px</Button>
            </div>
          </section>

          {/* 2. BADGES & DIETARY LABELS */}
          <section className="flex flex-col gap-6">
            <div className="border-b border-[rgba(69,52,41,0.08)] pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#2A1E17]">
                2. Dietary Badges & Logistics Chips
              </h2>
              <p className="font-sans text-sm text-[#786557]">
                Audited color roles with indicator prefixes and gold foil outlines.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="eggless">100% Eggless / Pure Veg</Badge>
              <Badge variant="egg">Contains Egg</Badge>
              <Badge variant="gold">Signature Bespoke Tier</Badge>
              <Badge variant="fulfillment">Same-Day Chilled Cargo</Badge>
              <Badge variant="default">Raspberry Tag</Badge>
              <Badge variant="secondary">Buttered Biscuit</Badge>
              <Badge variant="outline">Parchment Outline</Badge>
            </div>
          </section>

          {/* 3. CARDS & ELEVATION */}
          <section className="flex flex-col gap-6">
            <div className="border-b border-[rgba(69,52,41,0.08)] pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#2A1E17]">
                3. Cards & Ambient Elevation
              </h2>
              <p className="font-sans text-sm text-[#786557]">
                Layer 1 Warm Parchment (#F8F4EC) with 16px radius, parchment hairline border, and cocoa drop shadows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="eggless">100% Eggless</Badge>
                    <span className="font-sans font-bold tabular-nums text-lg text-[#2A1E17]">₹3,200</span>
                  </div>
                  <CardTitle className="mt-2">Pistachio & Rose Relais</CardTitle>
                  <CardDescription>
                    Bronte pistachio praline sponge with Persian rosewater Chantilly and raspberry glaze.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-[#786557]">Shelf Life: 36h refrigerated at 4°C</p>
                </CardContent>
                <CardFooter className="justify-between">
                  <Button variant="outline" size="sm">Customize</Button>
                  <Button variant="default" size="sm">Order Now</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="gold">Chef Reserve</Badge>
                    <span className="font-sans font-bold tabular-nums text-lg text-[#2A1E17]">₹4,500</span>
                  </div>
                  <CardTitle className="mt-2">Noir 85% Grand Cru</CardTitle>
                  <CardDescription>
                    Single-origin Madagascar dark chocolate mousse on roasted hazelnut feuilletine crunch.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-[#786557]">Includes luxury gold foil presentation cloche</p>
                </CardContent>
                <CardFooter className="justify-between">
                  <Button variant="outline" size="sm">Customize</Button>
                  <Button variant="gold" size="sm">VIP Order</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <Badge variant="fulfillment">45m Delivery</Badge>
                    <span className="font-sans font-bold tabular-nums text-lg text-[#2A1E17]">₹2,100</span>
                  </div>
                  <CardTitle className="mt-2">Vanilla Bean Saint-Honoré</CardTitle>
                  <CardDescription>
                    Caramelized puff pastry base topped with Madagascar vanilla cream and crisp choux pearls.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-[#786557]">Baked fresh every morning at 6:00 AM</p>
                </CardContent>
                <CardFooter className="justify-between">
                  <Button variant="outline" size="sm">Customize</Button>
                  <Button variant="pistachio" size="sm">Quick Bake</Button>
                </CardFooter>
              </Card>
            </div>
          </section>

          {/* 4. FORM INPUTS & CUSTOMIZER FIELDS */}
          <section className="flex flex-col gap-6">
            <div className="border-b border-[rgba(69,52,41,0.08)] pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#2A1E17]">
                4. Inputs, Textareas & Selects
              </h2>
              <p className="font-sans text-sm text-[#786557]">
                50px pill inputs and 16px textareas with raspberry focus ring and character-friendly cocoa text.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-[0.08em] text-[#453429]">
                  Message Inscribed on Cake (Max 35 Chars)
                </label>
                <Input placeholder="e.g. Joyeux Anniversaire Camille" />
                <span className="text-[11px] text-[#786557]">Rendered in hand-piped Valrhona chocolate cursive</span>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-[0.08em] text-[#453429]">
                  Fulfillment Atelier & Dispatch Hub
                </label>
                <Select value={selectedCity} onValueChange={(val) => val && setSelectedCity(val)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Kitchen Hub" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Mumbai Flagships</SelectLabel>
                      <SelectItem value="mumbai-bandra">Bandra West Atelier (Flagship)</SelectItem>
                      <SelectItem value="mumbai-colaba">Colaba Heritage Kitchen</SelectItem>
                      <SelectItem value="mumbai-juhu">Juhu Beach Vitrine</SelectItem>
                    </SelectGroup>
                    <SelectGroup>
                      <SelectLabel>Delhi NCR</SelectLabel>
                      <SelectItem value="delhi-mehrauli">Mehrauli Boutique & Kitchen</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-[0.08em] text-[#453429]">
                  Personal Gifting Note (Wax-Sealed Parchment Envelope)
                </label>
                <Textarea placeholder="Write an intimate celebration note to accompany the cake presentation..." />
              </div>
            </div>
          </section>

          {/* 5. MODALS & DRAWERS (DIALOG & SHEET) */}
          <section className="flex flex-col gap-6">
            <div className="border-b border-[rgba(69,52,41,0.08)] pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#2A1E17]">
                5. Modals & Sheets (Dialog & Drawer Primitives)
              </h2>
              <p className="font-sans text-sm text-[#786557]">
                Chantilly Cream surface (#FDFBF7), 24px soft organic corners, and warm roasted cocoa backdrop blur.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {/* Dialog Modal */}
              <Dialog>
                <DialogTrigger render={<Button variant="default">Open Atelier Modal</Button>} />
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Refrigerated Cold-Chain Dispatch</DialogTitle>
                    <DialogDescription>
                      All cakes are transported in active 4°C chilled insulated containers with continuous digital temperature telemetry.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4 font-sans text-sm text-[#453429] leading-relaxed flex flex-col gap-3">
                    <div className="rounded-xl bg-[#F8F4EC] p-4 border border-[rgba(69,52,41,0.08)]">
                      <span className="font-semibold text-[#971739]">Zero Melting Guarantee:</span> If your cake undergoes any thermal degradation during transit, our rider will immediately summon an express backup bake.
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline">Close Details</Button>} />
                    <Button variant="default">Understood</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Sheet Drawer */}
              <Sheet>
                <SheetTrigger render={<Button variant="outline">Open Gifting Cart Drawer</Button>} />
                <SheetContent side="right">
                  <SheetHeader>
                    <SheetTitle>Your Gifting Hamper</SheetTitle>
                    <SheetDescription>
                      Items curated for express refrigerated delivery today.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="py-6 flex flex-col gap-4 font-sans">
                    <div className="flex items-center justify-between rounded-xl bg-[#F8F4EC] p-4 border border-[rgba(69,52,41,0.08)]">
                      <div>
                        <p className="font-serif font-medium text-lg">Opéra Framboise</p>
                        <p className="text-xs text-[#786557]">6–8 portions • 100% Eggless</p>
                      </div>
                      <span className="font-bold tabular-nums text-[#2A1E17]">₹2,850</span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-[#F8F4EC] p-4 border border-[rgba(69,52,41,0.08)]">
                      <div>
                        <p className="font-serif font-medium text-lg">Valrhona Truffle Box</p>
                        <p className="text-xs text-[#786557]">12 pcs artisan ganache</p>
                      </div>
                      <span className="font-bold tabular-nums text-[#2A1E17]">₹1,400</span>
                    </div>
                  </div>
                  <SheetFooter>
                    <div className="flex w-full flex-col gap-3">
                      <div className="flex justify-between text-base font-bold text-[#2A1E17]">
                        <span>Total (Incl. Chilled Freight)</span>
                        <span className="tabular-nums">₹4,250</span>
                      </div>
                      <Button variant="default" size="lg" className="w-full">
                        Proceed to Express Checkout
                      </Button>
                    </div>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
          </section>

          {/* 6. TABS, ACCORDION & DATA TABLES */}
          <section className="flex flex-col gap-6">
            <div className="border-b border-[rgba(69,52,41,0.08)] pb-3">
              <h2 className="font-serif text-2xl font-medium text-[#2A1E17]">
                6. Tabs, Accordions & Menus
              </h2>
              <p className="font-sans text-sm text-[#786557]">
                Pill tabs track, Playfair accordion triggers, and menu-styled data tables.
              </p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="tasting">
              <TabsList>
                <TabsTrigger value="tasting">Tasting Notes</TabsTrigger>
                <TabsTrigger value="ingredients">Sourced Ingredients</TabsTrigger>
                <TabsTrigger value="care">Refrigeration & Care</TabsTrigger>
              </TabsList>
              <TabsContent value="tasting" className="p-4 rounded-xl bg-[#F8F4EC]">
                <p className="font-sans text-sm text-[#453429] leading-relaxed">
                  Opens with bright floral notes of wild forest strawberry, giving way to the deep, roasted bitterness of 70% Valrhona Guanaja chocolate and a delicate French almond crunch.
                </p>
              </TabsContent>
              <TabsContent value="ingredients" className="p-4 rounded-xl bg-[#F8F4EC]">
                <p className="font-sans text-sm text-[#453429] leading-relaxed">
                  Valrhona Guanaja 70%, Normandy churned butter, organic Italian almond flour, roasted Arabica beans from Chikmagalur, natural strawberry reduction.
                </p>
              </TabsContent>
              <TabsContent value="care" className="p-4 rounded-xl bg-[#F8F4EC]">
                <p className="font-sans text-sm text-[#453429] leading-relaxed">
                  Store at 2°C–4°C in the supplied airtight thermal cloche. For optimal aroma release, bring to ambient room temperature 15 minutes before knife ceremony.
                </p>
              </TabsContent>
            </Tabs>

            {/* Table */}
            <div className="mt-4">
              <h3 className="font-serif text-lg font-medium text-[#2A1E17] mb-3">
                Live Kitchen Slot Availability
              </h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Atelier Hub</TableHead>
                    <TableHead>Express Slot</TableHead>
                    <TableHead>Cold-Chain Vehicle</TableHead>
                    <TableHead className="text-right">Dispatch Fee</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Bandra West Flagship</TableCell>
                    <TableCell>45 Minutes (Express)</TableCell>
                    <TableCell>Chilled Cargo Bike</TableCell>
                    <TableCell className="text-right">₹150</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Colaba Atelier</TableCell>
                    <TableCell>60 Minutes</TableCell>
                    <TableCell>Refrigerated Van</TableCell>
                    <TableCell className="text-right">₹200</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Mehrauli Kitchen (Delhi)</TableCell>
                    <TableCell>Same Day 4:00 PM</TableCell>
                    <TableCell>Air Cargo Cryo-Pack</TableCell>
                    <TableCell className="text-right">₹450</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            {/* Accordion */}
            <div className="mt-4 max-w-3xl">
              <h3 className="font-serif text-lg font-medium text-[#2A1E17] mb-2">
                Frequently Inquired Atelier Details
              </h3>
              <Accordion>
                <AccordionItem value="eggless-prep">
                  <AccordionTrigger>How is the 100% Eggless integrity preserved?</AccordionTrigger>
                  <AccordionContent>
                    Our Bandra West flagship operates a dedicated physically segregated egg-free bakery kitchen with independent planetary mixers, proofing chambers, and conveyor ovens to guarantee zero cross-contact.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="multi-tier">
                  <AccordionTrigger>Are multi-tiered celebration cakes supported?</AccordionTrigger>
                  <AccordionContent>
                    Yes. Multi-tier cakes up to 5 tiers are equipped with food-grade internal acrylic stabilization dowels and are transported exclusively in custom shock-absorbing suspension crates.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
