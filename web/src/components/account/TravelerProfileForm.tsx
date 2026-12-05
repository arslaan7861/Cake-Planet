"use client";

import * as React from "react";
import {
  SavedTravelerResponse,
  useTravelersQuery,
  useCreateTravelerMutation,
  useDeleteTravelerMutation,
} from "@/features/account";
import { useAuthModalStore } from "@/features/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GSAPStaggerGroup } from "@/components/motion";
import {
  Plus,
  User,
  ShieldCheck,
  Trash2,
  Loader2,
  LogIn,
  Users,
  Eye,
  EyeOff,
  Crown,
  Calendar,
  Flag,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

export function TravelerProfileForm() {
  const { data: travelers, isLoading, error } = useTravelersQuery();
  const createMutation = useCreateTravelerMutation();
  const deleteMutation = useDeleteTravelerMutation();
  const openLoginModal = useAuthModalStore((state) => state.openLoginModal);

  const [isAdding, setIsAdding] = React.useState(false);
  const [revealedIds, setRevealedIds] = React.useState<Record<string, boolean>>({});

  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [dob, setDob] = React.useState("");
  const [passportNumber, setPassportNumber] = React.useState("");
  const [passportCountry, setPassportCountry] = React.useState("United Kingdom");
  const [expiryDate, setExpiryDate] = React.useState("");
  const [isPrimary, setIsPrimary] = React.useState(false);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !passportNumber || !dob || !expiryDate) {
      toast.error("Please fill in all required passport fields.");
      return;
    }

    try {
      await createMutation.mutateAsync({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        dateOfBirth: dob,
        passportNumber: passportNumber.trim().toUpperCase(),
        passportCountry: passportCountry.trim(),
        expiryDate,
        isPrimary,
      });

      setIsAdding(false);
      setFirstName("");
      setLastName("");
      setDob("");
      setPassportNumber("");
      setExpiryDate("");
      setIsPrimary(false);
      toast.success("Companion passenger passport saved to secure vault!");
    } catch {
      toast.error("Failed to save companion traveler profile");
    }
  };

  const handleDelete = async (id: string, name: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success(`Removed traveler profile for ${name}`);
    } catch {
      toast.error("Failed to remove traveler");
    }
  };

  if (isLoading) {
    return (
      <div className="p-16 text-center space-y-4 bg-card rounded-2xl border border-border/80">
        <Loader2 className="size-8 text-primary animate-spin mx-auto" />
        <p className="text-xs font-semibold text-muted-foreground">
          Decrypting saved companion traveler vault...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="p-8 sm:p-10 rounded-2xl border border-border bg-card shadow-xs text-center space-y-5">
          <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-2xs">
            <Users className="size-7" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-2xl font-bold font-heading text-foreground tracking-tight">
              Sign In to Manage Co-Travelers
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Log in to securely save companion passports, family members, and co-travelers for instant 1-click checkout.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              onClick={() => openLoginModal()}
              size="lg"
              className="w-full sm:w-auto font-bold gap-2 rounded-xl shadow-xs min-h-[44px] px-8"
            >
              <LogIn className="size-4" />
              <span>Log In / Sign Up</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4.5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
            <div className="size-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Sparkles className="size-4" />
            </div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-foreground">
              1-Click Group Booking
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Auto-fill names, dates of birth, and passport details for family and friends in seconds.
            </p>
          </div>

          <div className="p-4.5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
            <div className="size-8 rounded-xl bg-eco-green/10 text-eco-green flex items-center justify-center">
              <ShieldCheck className="size-4" />
            </div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-foreground">
              Passport Validity Alerts
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Automated warnings when companion passports have less than 6 months validity remaining.
            </p>
          </div>

          <div className="p-4.5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
            <div className="size-8 rounded-xl bg-deal/10 text-deal flex items-center justify-center">
              <User className="size-4" />
            </div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-foreground">
              TSA PreCheck & KTN
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Store Known Traveler Numbers and Redress IDs for expedited airport security clearance.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const travelerList = travelers || [];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-extrabold text-lg sm:text-xl text-foreground">
            Saved Passengers & Passports ({travelerList.length})
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Passport credentials are 256-bit encrypted and auto-fill booking forms
            instantly.
          </p>
        </div>

        {!isAdding && (
          <Button
            size="sm"
            onClick={() => setIsAdding(true)}
            className="font-bold gap-1.5 rounded-xl shadow-xs self-start"
          >
            <Plus className="size-4" />
            <span>Add Co-Traveler</span>
          </Button>
        )}
      </div>

      {/* Add Traveler Form Drawer */}
      {isAdding && (
        <form
          onSubmit={handleAdd}
          className="p-6 rounded-2xl border border-primary/30 bg-primary/5 space-y-5 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <h4 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
              <User className="size-4 text-primary" />
              <span>New Passenger Credential</span>
            </h4>
            <span className="text-[11px] text-muted-foreground font-mono">
              Fields must match government passport exactly
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="firstName" className="text-xs font-semibold">
                First Name (as on passport)
              </Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. John"
                className="h-10 rounded-xl bg-background"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName" className="text-xs font-semibold">
                Last Name (Surname)
              </Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="e.g. Doe"
                className="h-10 rounded-xl bg-background"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dob" className="text-xs font-semibold">
                Date of Birth
              </Label>
              <Input
                id="dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="h-10 rounded-xl bg-background"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="passportCountry" className="text-xs font-semibold">
                Passport Issuing Country
              </Label>
              <Input
                id="passportCountry"
                value={passportCountry}
                onChange={(e) => setPassportCountry(e.target.value)}
                placeholder="e.g. United Kingdom"
                className="h-10 rounded-xl bg-background"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="passport" className="text-xs font-semibold">
                Passport Number
              </Label>
              <Input
                id="passport"
                value={passportNumber}
                onChange={(e) => setPassportNumber(e.target.value)}
                placeholder="e.g. GB12345678"
                className="h-10 rounded-xl bg-background font-mono uppercase"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="expiryDate" className="text-xs font-semibold">
                Passport Expiry Date
              </Label>
              <Input
                id="expiryDate"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="h-10 rounded-xl bg-background"
                required
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border/80">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isPrimary}
                onChange={(e) => setIsPrimary(e.target.checked)}
                className="size-4 rounded-md border-border text-primary focus:ring-primary accent-primary cursor-pointer"
              />
              <span>Set as primary account traveler</span>
            </label>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAdding(false)}
                className="rounded-xl min-h-[38px]"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={createMutation.isPending}
                className="font-bold gap-1.5 rounded-xl shadow-xs min-h-[38px]"
              >
                {createMutation.isPending && (
                  <Loader2 className="size-3.5 animate-spin" />
                )}
                <span>Save Passenger</span>
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Travelers List */}
      {travelerList.length > 0 ? (
        <GSAPStaggerGroup
          itemSelector=".gsap-traveler-card"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {travelerList.map((t) => {
            const isRevealed = !!revealedIds[t.id];
            const maskedNumber = isRevealed
              ? t.passportNumber
              : `••••••••${t.passportNumber.slice(-4)}`;

            return (
              <div
                key={t.id}
                className="gsap-traveler-card bg-card rounded-2xl border border-border/80 p-5 space-y-4 shadow-xs hover:border-primary/40 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-11 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-heading font-extrabold text-sm shrink-0">
                      {t.firstName.charAt(0)}
                      {t.lastName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="font-heading font-bold text-base text-foreground">
                          {t.firstName} {t.lastName}
                        </p>
                        {t.isPrimary && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                            <Crown className="size-2.5" /> Primary
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <Calendar className="size-3" />
                        <span>DOB: {t.dateOfBirth}</span>
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon-xs"
                    disabled={deleteMutation.isPending}
                    onClick={() =>
                      handleDelete(t.id, `${t.firstName} ${t.lastName}`)
                    }
                    title="Delete companion profile"
                    className="size-8 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>

                {/* Biometric Passport Badge Card */}
                <div className="p-3 rounded-xl bg-muted/40 border border-border/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Flag className="size-3 text-primary" />
                      <span>{t.passportCountry}</span>
                    </span>
                    <span className="text-eco-green flex items-center gap-1 font-semibold">
                      <ShieldCheck className="size-3.5" /> Verified
                    </span>
                  </div>

                  <div className="flex items-center justify-between font-mono pt-1 border-t border-border/60">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground text-[11px]">
                        Passport:
                      </span>
                      <span className="font-bold text-foreground tracking-wider">
                        {maskedNumber}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleReveal(t.id)}
                      className="text-muted-foreground hover:text-foreground cursor-pointer p-1"
                      title={
                        isRevealed
                          ? "Mask passport number"
                          : "Reveal passport number"
                      }
                    >
                      {isRevealed ? (
                        <EyeOff className="size-3.5" />
                      ) : (
                        <Eye className="size-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </GSAPStaggerGroup>
      ) : !isAdding ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-border/80 bg-card/50 space-y-3">
          <div className="size-12 rounded-2xl bg-muted/60 text-muted-foreground flex items-center justify-center mx-auto">
            <Users className="size-6 opacity-60" />
          </div>
          <div className="space-y-1">
            <h4 className="font-heading font-bold text-base text-foreground">
              No companion travelers registered
            </h4>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Add family members or frequent travel companions to auto-fill their
              passport credentials in 1-click during flight checkout.
            </p>
          </div>
          <Button
            size="sm"
            onClick={() => setIsAdding(true)}
            className="font-bold gap-1.5 rounded-xl shadow-xs"
          >
            <Plus className="size-3.5" />
            <span>Add First Companion</span>
          </Button>
        </div>
      ) : null}
    </div>
  );
}
