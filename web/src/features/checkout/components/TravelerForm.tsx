"use client";

import * as React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCheckout } from "../context/CheckoutContext";
import { checkoutApi } from "../api.checkout";
import { useTravelersQuery } from "@/features/account";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import {
  User,
  Users,
  ShieldCheck,
  Plane,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  Lock,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const passengerSchema = z.object({
  title: z.string().optional(),
  firstName: z.string().min(1, "First name is required"),
  middleName: z.string().optional(),
  lastName: z.string().min(1, "Last name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["MALE", "FEMALE", "UNSPECIFIED"]),
  type: z.enum(["ADULT", "CHILD", "INFANT"]),
  passportNumber: z.string().min(6, "Passport number is required"),
  passportCountry: z.string().min(2, "Issuing country is required"),
  passportExpiry: z.string().min(1, "Passport expiry is required"),
  knownTravelerNumber: z.string().optional(),
  emergencyContact: z
    .object({
      name: z.string().optional(),
      relationship: z.string().optional(),
      phone: z.string().optional(),
    })
    .optional(),
  addOns: z
    .object({
      checkedBags: z.number(),
      carryOnBags: z.number(),
      seatPreference: z.string().optional().nullable(),
      carbonOffset: z.boolean().optional(),
    })
    .optional(),
});

const formSchema = z.object({
  contactEmail: z.string().email("Please enter a valid email address"),
  contactPhone: z.string().min(6, "Please enter a valid phone number"),
  smsAlertsOptIn: z.boolean().optional(),
  passengers: z
    .array(passengerSchema)
    .min(1, "At least one traveler is required"),
});

type FormValues = z.infer<typeof formSchema>;

export function TravelerForm() {
  const { booking, setBooking, goToNextStep, isProcessing, setIsProcessing } =
    useCheckout();
  const { data: savedTravelers } = useTravelersQuery();
  const [showEmergencyContact, setShowEmergencyContact] = React.useState(false);

  const form = useForm<any>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contactEmail: booking?.contactEmail || "",
      contactPhone: booking?.contactPhone || "",
      smsAlertsOptIn: true,
      passengers: booking?.passengers?.length
        ? booking.passengers.map((p) => ({
            title: p.title || "Mr",
            firstName: p.firstName || "",
            middleName: p.middleName || "",
            lastName: p.lastName || "",
            dob: p.dob || "",
            gender: p.gender || "UNSPECIFIED",
            type: p.type || "ADULT",
            passportNumber: p.passportNumber || "GB9821437",
            passportCountry: p.passportCountry || "United Kingdom",
            passportExpiry: p.passportExpiry || "2030-10-15",
            knownTravelerNumber: p.knownTravelerNumber || "",
            emergencyContact: p.emergencyContact || {
              name: "",
              relationship: "",
              phone: "",
            },
            addOns: p.addOns || { checkedBags: 0, carryOnBags: 0 },
          }))
        : [
            {
              title: "Mr",
              firstName: "",
              middleName: "",
              lastName: "",
              dob: "",
              gender: "UNSPECIFIED",
              type: "ADULT",
              passportNumber: "",
              passportCountry: "United Kingdom",
              passportExpiry: "",
              knownTravelerNumber: "",
              emergencyContact: { name: "", relationship: "", phone: "" },
              addOns: { checkedBags: 0, carryOnBags: 0 },
            },
          ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "passengers",
  });

  const handleAutoFillTraveler = (
    index: number,
    traveler: {
      firstName: string;
      lastName: string;
      dateOfBirth: string;
      passportNumber: string;
      passportCountry: string;
      expiryDate: string;
    }
  ) => {
    form.setValue(`passengers.${index}.firstName`, traveler.firstName);
    form.setValue(`passengers.${index}.lastName`, traveler.lastName);
    form.setValue(`passengers.${index}.dob`, traveler.dateOfBirth);
    form.setValue(`passengers.${index}.passportNumber`, traveler.passportNumber);
    form.setValue(`passengers.${index}.passportCountry`, traveler.passportCountry);
    form.setValue(`passengers.${index}.passportExpiry`, traveler.expiryDate);
    toast.success(`Auto-filled ${traveler.firstName}'s passport credentials`);
  };

  async function onSubmit(values: FormValues) {
    if (!booking) return;
    try {
      setIsProcessing(true);
      const updated = await checkoutApi.updatePassengers(booking.id, values);
      setBooking(updated);
      toast.success("Traveler details verified!");
      goToNextStep();
    } catch (err: any) {
      toast.error("Failed to save travelers", {
        description: err.response?.data?.detail || err.message,
      });
    } finally {
      setIsProcessing(false);
    }
  }

  const savedList = savedTravelers || [];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Contact Information Card */}
        <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-border/80 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Mail className="size-4" />
              </div>
              <h2 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
                Contact & Booking Updates
              </h2>
            </div>
            <span className="text-[11px] text-muted-foreground font-mono">
              E-ticket will be sent here
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="contactEmail"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold">
                    Email Address (for E-Ticket)
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. traveler@example.com"
                      className="h-10 rounded-xl bg-background"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-[11px]" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactPhone"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold">
                    Mobile Phone (with country code)
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. +44 7911 123456"
                      className="h-10 rounded-xl bg-background font-mono"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-[11px]" />
                </FormItem>
              )}
            />
          </div>

          {/* SMS Alerts Opt-in */}
          <FormField
            control={form.control}
            name="smsAlertsOptIn"
            render={({ field }) => (
              <label className="flex items-center gap-2.5 text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  className="size-4 rounded-md border-border text-primary focus:ring-primary accent-primary"
                />
                <span>
                  Receive free real-time flight delay & gate change SMS alerts
                </span>
              </label>
            )}
          />
        </div>

        {/* Passenger Forms */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
                Passenger Details & Passports ({fields.length})
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Names must match government-issued passports exactly.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                append({
                  title: "Mr",
                  firstName: "",
                  middleName: "",
                  lastName: "",
                  dob: "",
                  gender: "UNSPECIFIED",
                  type: "ADULT",
                  passportNumber: "",
                  passportCountry: "United Kingdom",
                  passportExpiry: "",
                  knownTravelerNumber: "",
                  emergencyContact: { name: "", relationship: "", phone: "" },
                  addOns: { checkedBags: 0, carryOnBags: 0 },
                })
              }
              className="gap-1.5 font-bold rounded-xl shadow-xs"
            >
              <Plus className="size-3.5" />
              <span>Add Passenger</span>
            </Button>
          </div>

          {fields.map((field, index) => (
            <div
              key={field.id}
              className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-5 shadow-xs relative group"
            >
              {/* Passenger Header & Saved Auto-fill Chips */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="size-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-heading font-bold text-xs">
                    P{index + 1}
                  </div>
                  <h3 className="font-heading font-bold text-sm text-foreground">
                    Traveler {index + 1}{" "}
                    <span className="text-xs text-muted-foreground font-normal">
                      (Lead Passenger)
                    </span>
                  </h3>
                </div>

                {index > 0 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => remove(index)}
                    title="Remove passenger"
                    className="size-7 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                )}
              </div>

              {/* Saved Co-Traveler Quick Fill Pills (if any saved) */}
              {savedList.length > 0 && (
                <div className="p-3 rounded-xl bg-muted/40 border border-border/60 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-muted-foreground flex items-center gap-1">
                    <Sparkles className="size-3 text-primary" /> Auto-fill from vault:
                  </span>
                  {savedList.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleAutoFillTraveler(index, t)}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-card border border-border hover:border-primary/50 hover:bg-primary/5 text-foreground transition-colors cursor-pointer"
                    >
                      {t.firstName} {t.lastName}
                    </button>
                  ))}
                </div>
              )}

              {/* Names & DOB */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <FormField
                    control={form.control}
                    name={`passengers.${index}.title`}
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-xs font-semibold">
                          Title
                        </FormLabel>
                        <FormControl>
                          <select
                            {...field}
                            className="w-full h-10 rounded-xl border border-input bg-background px-2.5 py-1 text-xs text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                          >
                            <option value="Mr">Mr</option>
                            <option value="Ms">Ms</option>
                            <option value="Mrs">Mrs</option>
                            <option value="Dr">Dr</option>
                          </select>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="sm:col-span-5 space-y-1.5">
                  <FormField
                    control={form.control}
                    name={`passengers.${index}.firstName`}
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-xs font-semibold">
                          First Name (as on passport)
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. John"
                            className="h-10 rounded-xl bg-background"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-[11px]" />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="sm:col-span-5 space-y-1.5">
                  <FormField
                    control={form.control}
                    name={`passengers.${index}.lastName`}
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-xs font-semibold">
                          Last Name (Surname)
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. Doe"
                            className="h-10 rounded-xl bg-background"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-[11px]" />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* DOB & Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name={`passengers.${index}.dob`}
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-xs font-semibold">
                        Date of Birth
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          className="h-10 rounded-xl bg-background"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-[11px]" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`passengers.${index}.gender`}
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-xs font-semibold">
                        Gender (for TSA Manifest)
                      </FormLabel>
                      <FormControl>
                        <select
                          {...field}
                          className="w-full h-10 rounded-xl border border-input bg-background px-3 py-1 text-xs text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          <option value="MALE">Male</option>
                          <option value="FEMALE">Female</option>
                          <option value="UNSPECIFIED">Unspecified / Other</option>
                        </select>
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              {/* Passport & Travel Credentials Section */}
              <div className="pt-3 border-t border-border/60 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-eco-green" />
                    <span>Passport & International Travel Document</span>
                  </h4>
                  <span className="text-[10px] text-muted-foreground">
                    Encrypted Manifest
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name={`passengers.${index}.passportNumber`}
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-xs font-semibold">
                          Passport Number
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. GB12345678"
                            className="h-10 rounded-xl bg-background font-mono uppercase"
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage className="text-[11px]" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`passengers.${index}.passportCountry`}
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-xs font-semibold">
                          Issuing Country
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g. United Kingdom"
                            className="h-10 rounded-xl bg-background"
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage className="text-[11px]" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`passengers.${index}.passportExpiry`}
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <FormLabel className="text-xs font-semibold">
                          Passport Expiry Date
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            className="h-10 rounded-xl bg-background"
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage className="text-[11px]" />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Contact Information (Collapsible) */}
        <div className="bg-card rounded-2xl border border-border/80 p-5 shadow-xs space-y-4">
          <button
            type="button"
            onClick={() => setShowEmergencyContact(!showEmergencyContact)}
            className="w-full flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              <h3 className="font-heading font-bold text-sm text-foreground">
                Emergency Contact (Optional)
              </h3>
            </div>
            {showEmergencyContact ? (
              <ChevronUp className="size-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="size-4 text-muted-foreground" />
            )}
          </button>

          {showEmergencyContact && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border/60 animate-in fade-in">
              <FormField
                control={form.control}
                name="passengers.0.emergencyContact.name"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold">
                      Contact Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Jane Doe"
                        className="h-10 rounded-xl bg-background"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="passengers.0.emergencyContact.relationship"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold">
                      Relationship
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Spouse / Parent"
                        className="h-10 rounded-xl bg-background"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="passengers.0.emergencyContact.phone"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold">
                      Emergency Phone
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="+1 234 567 8900"
                        className="h-10 rounded-xl bg-background font-mono"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          )}
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Lock className="size-3.5 text-eco-green" />
            <span>256-Bit Encrypted Passenger Transmission</span>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isProcessing}
            className="font-bold px-8 rounded-xl shadow-xs min-h-[44px]"
          >
            {isProcessing ? "Verifying..." : "Continue to Add-ons & Baggage"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
