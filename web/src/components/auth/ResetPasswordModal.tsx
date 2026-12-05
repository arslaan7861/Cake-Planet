"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription as ShadcnDialogDescription, DialogTitle as ShadcnDialogTitle } from "@/components/ui/dialog";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useResetPassword, resetPasswordSchema, ResetPasswordFormValues, useAuthModalStore } from "@/features/auth";
import { ApiError } from "@/types/api";
import { Controller } from "react-hook-form";

export function ResetPasswordModal() {
  const router = useRouter();
  const { isResetPasswordModalOpen, closeResetPasswordModal, resetEmail, openLoginModal, returnUrl } = useAuthModalStore();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: resetEmail,
      code: "",
      new_password: "",
    }
  });

  const { mutate: resetPassword, isPending } = useResetPassword();

  const onSubmit = (data: ResetPasswordFormValues) => {
    // Ensure email is set from store just in case
    data.email = resetEmail;
    
    resetPassword(data, {
      onSuccess: () => {
        toast.success("Password reset successfully! You are now logged in.");
        closeResetPasswordModal();
        const targetPath = returnUrl || "/account";
        router.push(targetPath);
      },
      onError: (err: unknown) => {
        const error = err as ApiError;
        toast.error(error.message || "Failed to reset password");
      },
    });
  };

  return (
    <Dialog open={isResetPasswordModalOpen} onOpenChange={(open) => !open && closeResetPasswordModal()}>
      <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-sm" showCloseButton={false}>
        <ShadcnDialogTitle className="sr-only">Reset Password</ShadcnDialogTitle>
        <ShadcnDialogDescription className="sr-only">Enter your reset code and new password.</ShadcnDialogDescription>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl">Reset Password</CardTitle>
            <CardDescription>Enter the code sent to {resetEmail} and your new password.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              
              <div className="space-y-2 flex flex-col items-center">
                <Label htmlFor="code" className="self-start">Verification Code</Label>
                <Controller
                  control={control}
                  name="code"
                  render={({ field }) => (
                    <InputOTP
                      maxLength={6}
                      value={field.value}
                      onChange={field.onChange}
                      disabled={isPending}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  )}
                />
                {errors.code && <p className="text-sm text-destructive self-start">{errors.code.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="new_password">New Password</Label>
                <Input id="new_password" type="password" {...register("new_password")} />
                {errors.new_password && <p className="text-sm text-destructive">{errors.new_password.message}</p>}
              </div>
              
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Resetting..." : "Reset Password"}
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
