"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCheckout } from "../context/CheckoutContext";
import { checkoutApi } from "../api.checkout";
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
  Lock,
  CreditCard,
  ShieldCheck,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { cn } from "cn";
import { formatPrice } from "@/lib/currency";

const paymentSchema = z.object({
  cardholderName: z.string().min(2, "Cardholder name is required"),
  cardNumber: z.string().min(14, "Valid 16-digit card number is required"),
  expiryDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, "MM/YY format required"),
  cvv: z.string().min(3, "3 or 4-digit CVV is required"),
  billingSameAsContact: z.boolean().optional(),
  billingStreet: z.string().optional(),
  billingCity: z.string().optional(),
  billingPostalCode: z.string().optional(),
  billingCountry: z.string().optional(),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

type CardBrand = "visa" | "mastercard" | "amex" | "discover" | "unknown";

function detectCardBrand(number: string): CardBrand {
  const cleaned = number.replace(/\s+/g, "");
  if (/^4/.test(cleaned)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(cleaned)) return "mastercard";
  if (/^3[47]/.test(cleaned)) return "amex";
  if (/^6(?:011|5)/.test(cleaned)) return "discover";
  return "unknown";
}

function formatCardNumber(value: string): string {
  const cleaned = value.replace(/\D/g, "").slice(0, 16);
  const parts = [];
  for (let i = 0; i < cleaned.length; i += 4) {
    parts.push(cleaned.substring(i, i + 4));
  }
  return parts.join(" ");
}

function formatExpiryDate(value: string): string {
  const cleaned = value.replace(/\D/g, "").slice(0, 4);
  if (cleaned.length >= 2) {
    return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
  }
  return cleaned;
}

export function PaymentForm() {
  const router = useRouter();
  const {
    booking,
    setBooking,
    goToPreviousStep,
    isProcessing,
    setIsProcessing,
    carbonOffsetEnabled,
  } = useCheckout();

  const [showCustomBilling, setShowCustomBilling] = React.useState(false);

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardholderName: booking?.passengers?.[0]?.firstName
        ? `${booking.passengers[0].firstName} ${booking.passengers[0].lastName}`
        : "",
      cardNumber: "4242 4242 4242 4242",
      expiryDate: "12/28",
      cvv: "123",
      billingSameAsContact: true,
      billingStreet: "",
      billingCity: "",
      billingPostalCode: "",
      billingCountry: "United Kingdom",
    },
  });

  const cardNumber = form.watch("cardNumber") || "";
  const cardBrand = detectCardBrand(cardNumber);

  // Compute live total including add-ons and carbon offset
  const passengerList = booking?.passengers || [];
  const addOnsTotal = passengerList.reduce((acc, p) => {
    let sub = 0;
    if (p.addOns?.checkedBags) sub += p.addOns.checkedBags * 35;
    if (p.addOns?.carryOnBags) sub += p.addOns.carryOnBags * 20;
    if (p.addOns?.seatPreference && p.addOns.seatPreference === "Aisle") sub += 15;
    if (p.addOns?.seatPreference && p.addOns.seatPreference === "Window") sub += 15;
    if (p.addOns?.seatPreference && p.addOns.seatPreference === "Extra Legroom") sub += 32;
    return acc + sub;
  }, 0);

  const carbonCost = carbonOffsetEnabled ? passengerList.length * 4.5 : 0;
  const grandTotal = (booking?.price?.total || 0) + addOnsTotal + carbonCost;

  async function onSubmit(values: PaymentFormValues) {
    if (!booking) return;
    try {
      setIsProcessing(true);
      const confirmed = await checkoutApi.processPayment(booking.id, {
        cardNumber: values.cardNumber.replace(/\s+/g, ""),
        expiryDate: values.expiryDate,
        cvv: values.cvv,
        cardholderName: values.cardholderName,
      });

      setBooking(confirmed);
      toast.success("Payment confirmed & ticket issued!");
      router.push(`/booking-confirmation/${confirmed.id}`);
    } catch (err: any) {
      toast.error("Payment authorization failed", {
        description:
          err.response?.data?.detail || err.message || "Please check card details.",
      });
      setIsProcessing(false);
    }
  }

  const handleSimulatedExpressPay = (method: string) => {
    toast.info(`Processing ${method} authorization...`);
    form.handleSubmit(onSubmit)();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Express Checkout Bar */}
        <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-extrabold text-sm uppercase tracking-wider text-muted-foreground">
              1-Click Express Checkout
            </h3>
            <span className="text-[11px] text-eco-green font-semibold flex items-center gap-1">
              <ShieldCheck className="size-3.5" /> Biometric Tokenized
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={isProcessing}
              onClick={() => handleSimulatedExpressPay("Apple Pay")}
              className="h-12 bg-black text-white hover:bg-zinc-900 border-black font-heading font-bold text-sm rounded-xl gap-2 cursor-pointer shadow-xs"
            >
              <span> Pay</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={isProcessing}
              onClick={() => handleSimulatedExpressPay("Google Pay")}
              className="h-12 bg-white text-zinc-900 hover:bg-zinc-100 border-border font-heading font-bold text-sm rounded-xl gap-2 cursor-pointer shadow-xs"
            >
              <span>G Pay</span>
            </Button>
          </div>

          <div className="relative flex items-center justify-center pt-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/80" />
            </div>
            <span className="relative bg-card px-3 text-[11px] font-semibold text-muted-foreground uppercase">
              Or Pay with Credit / Debit Card
            </span>
          </div>
        </div>

        {/* Card Details Card */}
        <div className="bg-card rounded-2xl border border-border/80 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-border/80 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <CreditCard className="size-4" />
              </div>
              <h3 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
                Payment Card Details
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-muted text-muted-foreground">
                {cardBrand === "unknown" ? "Card" : cardBrand.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Sandbox Demo Reassurance */}
          <div className="p-3.5 rounded-xl bg-primary/5 border border-primary/20 text-xs text-foreground flex items-center gap-2.5">
            <Sparkles className="size-4 text-primary shrink-0" />
            <p>
              <strong>Demo Payment Simulation:</strong> Test details are pre-filled.
              Clicking &quot;Pay Now&quot; simulates a real-time banking settlement.
            </p>
          </div>

          <div className="space-y-4">
            <FormField
              control={form.control}
              name="cardholderName"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold">
                    Name on Card
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. John Doe"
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
              name="cardNumber"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold">
                    Card Number
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="4242 4242 4242 4242"
                        className="h-10 rounded-xl bg-background font-mono tracking-wider pr-14"
                        {...field}
                        onChange={(e) =>
                          field.onChange(formatCardNumber(e.target.value))
                        }
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-muted-foreground uppercase">
                        {cardBrand === "visa" && "VISA"}
                        {cardBrand === "mastercard" && "MC"}
                        {cardBrand === "amex" && "AMEX"}
                        {cardBrand === "discover" && "DISC"}
                      </span>
                    </div>
                  </FormControl>
                  <FormMessage className="text-[11px]" />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold">
                      Expiration Date (MM/YY)
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="12/28"
                        className="h-10 rounded-xl bg-background font-mono text-center"
                        {...field}
                        onChange={(e) =>
                          field.onChange(formatExpiryDate(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage className="text-[11px]" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cvv"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold flex items-center justify-between">
                      <span>CVV / Security Code</span>
                      <span className="text-[10px] text-muted-foreground font-normal">
                        3 or 4 digits
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="123"
                        type="password"
                        maxLength={4}
                        className="h-10 rounded-xl bg-background font-mono text-center"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-[11px]" />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Billing Address Toggle */}
          <div className="pt-3 border-t border-border/60 space-y-3">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={!showCustomBilling}
                onChange={(e) => setShowCustomBilling(!e.target.checked)}
                className="size-4 rounded-md border-border text-primary focus:ring-primary accent-primary cursor-pointer"
              />
              <span>Billing address is the same as contact details</span>
            </label>

            {showCustomBilling && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 animate-in fade-in">
                <Input
                  placeholder="Street Address"
                  className="h-10 rounded-xl bg-background text-xs"
                />
                <Input
                  placeholder="City"
                  className="h-10 rounded-xl bg-background text-xs"
                />
                <Input
                  placeholder="Postal Code"
                  className="h-10 rounded-xl bg-background text-xs"
                />
                <Input
                  placeholder="Country"
                  defaultValue="United Kingdom"
                  className="h-10 rounded-xl bg-background text-xs"
                />
              </div>
            )}
          </div>
        </div>

        {/* Navigation & Final Pay CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={goToPreviousStep}
            disabled={isProcessing}
            className="rounded-xl min-h-[44px] font-bold gap-1.5 order-2 sm:order-1"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Add-ons</span>
          </Button>

          <Button
            type="submit"
            size="lg"
            disabled={isProcessing}
            className="font-bold px-10 rounded-xl shadow-xs min-h-[48px] text-base gap-2 order-1 sm:order-2 bg-primary text-primary-foreground hover:bg-primary/95"
          >
            {isProcessing ? (
              <>
                <Loader2 className="size-5 animate-spin" />
                <span>Authorizing Payment...</span>
              </>
            ) : (
              <>
                <Lock className="size-4" />
                <span>
                  Pay {formatPrice(grandTotal, booking?.price?.currency)}
                </span>
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
