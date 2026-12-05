"use client";

import * as React from "react";
import {
  useCreateLoyaltyCardMutation,
  useDeleteLoyaltyCardMutation,
  useLoyaltyCardsQuery,
  LoyaltyCard,
} from "@/features/account";
import { useAuthModalStore } from "@/features/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GSAPStaggerGroup } from "@/components/motion";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion, GSAP_EASING } from "@/lib/motion";
import {
  Plus,
  Award,
  CreditCard,
  Trash2,
  Loader2,
  LogIn,
  QrCode,
  Sparkles,
  Plane,
  ShieldCheck,
  Crown,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";

const PRESET_PROGRAMS = [
  { name: "British Airways Executive Club", alliance: "Oneworld" },
  { name: "Emirates Skywards", alliance: "None" },
  { name: "United Airlines MileagePlus", alliance: "Star Alliance" },
  { name: "Delta SkyMiles", alliance: "SkyTeam" },
  { name: "Lufthansa Miles & More", alliance: "Star Alliance" },
  { name: "Singapore Airlines KrisFlyer", alliance: "Star Alliance" },
  { name: "Qatar Airways Privilege Club", alliance: "Oneworld" },
  { name: "Air France / KLM Flying Blue", alliance: "SkyTeam" },
];

function DigitalLoyaltyPass({
  card,
  onDelete,
}: {
  card: LoyaltyCard;
  onDelete: (id: string, name: string) => void;
}) {
  const cardContainerRef = React.useRef<HTMLDivElement>(null);

  const getAllianceStyles = (alliance: string) => {
    switch (alliance) {
      case "Star Alliance":
        return {
          bgGradient:
            "from-slate-950 via-slate-900 to-amber-950/40 border-amber-500/30 text-slate-100",
          badgeBg: "bg-amber-500/20 text-amber-300 border-amber-500/30",
          foilColor: "text-amber-400",
        };
      case "Oneworld":
        return {
          bgGradient:
            "from-blue-950 via-indigo-950 to-slate-900 border-blue-500/30 text-blue-50",
          badgeBg: "bg-blue-500/20 text-blue-300 border-blue-500/30",
          foilColor: "text-blue-400",
        };
      case "SkyTeam":
        return {
          bgGradient:
            "from-slate-900 via-sky-950 to-slate-950 border-sky-500/30 text-sky-50",
          badgeBg: "bg-sky-500/20 text-sky-300 border-sky-500/30",
          foilColor: "text-sky-400",
        };
      default:
        return {
          bgGradient:
            "from-zinc-900 via-zinc-800 to-zinc-950 border-zinc-700/50 text-zinc-100",
          badgeBg: "bg-zinc-700/40 text-zinc-300 border-zinc-600/40",
          foilColor: "text-primary",
        };
    }
  };

  const style = getAllianceStyles(card.alliance);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !cardContainerRef.current) return;
    const rect = cardContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / (rect.height / 2)) * 6;
    const rotY = (x / (rect.width / 2)) * 6;

    gsap.to(cardContainerRef.current, {
      rotateX: rotX,
      rotateY: rotY,
      duration: 0.25,
      ease: "power1.out",
      transformPerspective: 800,
    });
  };

  const handleMouseLeave = () => {
    if (prefersReducedMotion() || !cardContainerRef.current) return;
    gsap.to(cardContainerRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: GSAP_EASING.smooth,
    });
  };

  return (
    <div
      ref={cardContainerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative aspect-[1.586/1] rounded-2xl border p-5 sm:p-6 flex flex-col justify-between shadow-lg overflow-hidden select-none transition-shadow hover:shadow-2xl bg-gradient-to-br",
        style.bgGradient
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Decorative Shimmer Texture */}
      <div className="absolute -right-12 -top-12 size-40 rounded-full bg-white/5 blur-2xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Award className={cn("size-5", style.foilColor)} />
            <h5 className="font-heading font-extrabold text-sm sm:text-base tracking-tight truncate max-w-[180px]">
              {card.programName}
            </h5>
          </div>
          <span
            className={cn(
              "inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border",
              style.badgeBg
            )}
          >
            {card.alliance}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card.id, card.programName);
          }}
          className="size-7 rounded-lg bg-black/30 hover:bg-destructive/80 text-white/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          title="Delete loyalty pass"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>

      {/* Center Tier Emblem */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-mono font-bold text-white/60 tracking-wider">
            Status Tier
          </span>
          <p className="font-heading font-black text-lg sm:text-xl text-white tracking-wide uppercase">
            {card.tier}
          </p>
        </div>

        <div className="size-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white/80">
          <QrCode className="size-6" />
        </div>
      </div>

      {/* Footer Member Number */}
      <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between">
        <div className="space-y-0.5">
          <span className="text-[9px] uppercase font-mono text-white/50 tracking-wider">
            Frequent Flyer No.
          </span>
          <p className="font-mono font-black text-sm sm:text-base tracking-widest text-white tabular-nums">
            {card.memberNumber}
          </p>
        </div>

        <CreditCard className="size-4 text-white/40" />
      </div>
    </div>
  );
}

export function LoyaltyCardManager() {
  const { data, isLoading, error } = useLoyaltyCardsQuery();
  const createMutation = useCreateLoyaltyCardMutation();
  const deleteMutation = useDeleteLoyaltyCardMutation();
  const openLoginModal = useAuthModalStore((state) => state.openLoginModal);

  const cards = data?.cards || [];

  const [isAdding, setIsAdding] = React.useState(false);
  const [programName, setProgramName] = React.useState("");
  const [alliance, setAlliance] = React.useState("None");
  const [memberNumber, setMemberNumber] = React.useState("");
  const [tier, setTier] = React.useState("Gold");

  const handleProgramPreset = (prog: string) => {
    setProgramName(prog);
    const match = PRESET_PROGRAMS.find((p) => p.name === prog);
    if (match) {
      setAlliance(match.alliance);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!programName.trim() || !memberNumber.trim()) return;

    try {
      await createMutation.mutateAsync({
        programName: programName.trim(),
        alliance,
        memberNumber: memberNumber.trim().toUpperCase(),
        tier: tier.trim() || "Standard",
      });
      setIsAdding(false);
      setProgramName("");
      setAlliance("None");
      setMemberNumber("");
      setTier("Gold");
      toast.success(`Loyalty program ${programName} added to PassKit vault!`);
    } catch (error: any) {
      toast.error("Failed to save loyalty program", {
        description: error.message || "Please try again.",
      });
    }
  };

  const handleDelete = async (cardId: string, name: string) => {
    try {
      await deleteMutation.mutateAsync(cardId);
      toast.success(`Removed loyalty pass for ${name}`);
    } catch (error: any) {
      toast.error("Failed to delete card", {
        description: error.message || "Please try again.",
      });
    }
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="p-8 sm:p-10 rounded-2xl border border-border bg-card shadow-xs text-center space-y-5">
          <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-2xs">
            <Award className="size-7" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-2xl font-bold font-heading text-foreground tracking-tight">
              Sign In to Manage Loyalty Passes
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Log in to manage your frequent flyer programs and alliance cards (Star Alliance, Oneworld, SkyTeam) with automated booking credit.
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
              Auto-Credited Miles
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Frequent flyer numbers are automatically transmitted to airlines and OTAs during checkout.
            </p>
          </div>

          <div className="p-4.5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
            <div className="size-8 rounded-xl bg-eco-green/10 text-eco-green flex items-center justify-center">
              <Award className="size-4" />
            </div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-foreground">
              Alliance Multi-Tiering
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Track Gold, Silver, and Platinum elite tier status across all global airline alliances.
            </p>
          </div>

          <div className="p-4.5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
            <div className="size-8 rounded-xl bg-deal/10 text-deal flex items-center justify-center">
              <Crown className="size-4" />
            </div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-foreground">
              3D Holographic Vault
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Interactive 3D foil cards with barcode lookup and simulated magnetic strip data.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-extrabold text-lg sm:text-xl text-foreground">
            Frequent Flyer & Loyalty Cards ({cards.length})
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Airline miles and alliance status points automatically credit to your
            checkout bookings.
          </p>
        </div>

        {!isAdding && (
          <Button
            size="sm"
            onClick={() => setIsAdding(true)}
            className="font-bold gap-1.5 rounded-xl shadow-xs self-start"
          >
            <Plus className="size-4" />
            <span>Add Membership Pass</span>
          </Button>
        )}
      </div>

      {/* Add Loyalty Card Form */}
      {isAdding && (
        <form
          onSubmit={handleAdd}
          className="p-6 rounded-2xl border border-primary/30 bg-primary/5 space-y-5 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <h4 className="font-heading font-bold text-sm text-foreground flex items-center gap-2">
              <Award className="size-4 text-primary" />
              <span>Register Frequent Flyer Program</span>
            </h4>
            <span className="text-[11px] text-muted-foreground font-mono">
              Auto-applies during flight checkout
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="progName" className="text-xs font-semibold">
                Airline Program
              </Label>
              <Input
                id="progName"
                value={programName}
                onChange={(e) => handleProgramPreset(e.target.value)}
                placeholder="e.g. Emirates Skywards"
                className="h-10 rounded-xl bg-background"
                list="preset-programs"
                required
              />
              <datalist id="preset-programs">
                {PRESET_PROGRAMS.map((p) => (
                  <option key={p.name} value={p.name} />
                ))}
              </datalist>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="alliance" className="text-xs font-semibold">
                Global Alliance
              </Label>
              <select
                id="alliance"
                value={alliance}
                onChange={(e) => setAlliance(e.target.value)}
                className="w-full h-10 rounded-xl border border-input bg-background px-3 py-1 text-xs text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="None">None / Independent</option>
                <option value="Star Alliance">Star Alliance</option>
                <option value="Oneworld">Oneworld</option>
                <option value="SkyTeam">SkyTeam</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="memNum" className="text-xs font-semibold">
                Membership / Account No.
              </Label>
              <Input
                id="memNum"
                value={memberNumber}
                onChange={(e) => setMemberNumber(e.target.value)}
                placeholder="e.g. EK-9821734"
                className="h-10 rounded-xl bg-background font-mono uppercase"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="tier" className="text-xs font-semibold">
                Status Tier
              </Label>
              <Input
                id="tier"
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                placeholder="e.g. Platinum / Gold"
                className="h-10 rounded-xl bg-background"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border/80">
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
              className="font-bold gap-1.5 rounded-xl shadow-xs min-h-[38px]"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending && (
                <Loader2 className="size-3.5 animate-spin" />
              )}
              <span>Save Membership</span>
            </Button>
          </div>
        </form>
      )}

      {/* Cards Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[1.586/1] rounded-2xl border border-border/80 bg-card p-6 space-y-4 shadow-xs animate-pulse"
            >
              <div className="h-6 w-1/3 bg-muted rounded-lg" />
              <div className="h-4 w-2/3 bg-muted rounded-lg" />
              <div className="h-4 w-1/2 bg-muted rounded-lg" />
            </div>
          ))}
        </div>
      ) : cards.length === 0 && !isAdding ? (
        <div className="p-12 text-center border border-dashed border-border/80 rounded-2xl bg-card/50 space-y-3">
          <div className="size-12 rounded-2xl bg-muted/60 text-muted-foreground flex items-center justify-center mx-auto">
            <Award className="size-6 opacity-60" />
          </div>
          <div className="space-y-1">
            <h4 className="font-heading font-bold text-base text-foreground">
              No frequent flyer passes added yet
            </h4>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Add your airline membership programs (Emirates Skywards, Star
              Alliance, Oneworld) to automatically earn miles on every booking.
            </p>
          </div>
          <Button
            size="sm"
            onClick={() => setIsAdding(true)}
            className="font-bold gap-1.5 rounded-xl shadow-xs"
          >
            <Plus className="size-3.5" />
            <span>Add Membership Pass</span>
          </Button>
        </div>
      ) : (
        <GSAPStaggerGroup
          itemSelector=".gsap-pass-card"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {cards.map((c) => (
            <div key={c.id} className="gsap-pass-card">
              <DigitalLoyaltyPass card={c} onDelete={handleDelete} />
            </div>
          ))}
        </GSAPStaggerGroup>
      )}
    </div>
  );
}
