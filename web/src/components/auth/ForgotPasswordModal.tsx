"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription as ShadcnDialogDescription, DialogTitle as ShadcnDialogTitle } from "@/components/ui/dialog";
import { useForgotPassword, forgotPasswordSchema, ForgotPasswordFormValues, useAuthModalStore } from "@/features/auth";
import { ApiError } from "@/types/api";

export function ForgotPasswordModal() {
  const { isForgotPasswordModalOpen, closeForgotPasswordModal, openLoginModal, openResetPasswordModal } = useAuthModalStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const onSubmit = (data: ForgotPasswordFormValues) => {
    forgotPassword(data, {
      onSuccess: () => {
        openResetPasswordModal(data.email);
        toast.success("Reset code sent! Check your email.");
      },
      onError: (err: unknown) => {
        const error = err as ApiError;
        toast.error(error.message || "Failed to request password reset");
      },
    });
  };

  return (
    <Dialog open={isForgotPasswordModalOpen} onOpenChange={(open) => !open && closeForgotPasswordModal()}>
      <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-sm" showCloseButton={false}>
        <ShadcnDialogTitle className="sr-only">Forgot Password</ShadcnDialogTitle>
        <ShadcnDialogDescription className="sr-only">Request a password reset.</ShadcnDialogDescription>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl">Forgot Password</CardTitle>
            <CardDescription>Enter your email to receive a reset code.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="forgot-email">Email</Label>
                <Input id="forgot-email" type="email" placeholder="m@example.com" {...register("email")} />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
              
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Sending..." : "Send Reset Code"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <button
              type="button"
              onClick={() => openLoginModal()}
              className="text-sm text-primary hover:underline font-medium"
            >
              Back to Login
            </button>
          </CardFooter>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
