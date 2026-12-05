"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription as ShadcnDialogDescription, DialogTitle as ShadcnDialogTitle } from "@/components/ui/dialog";
import { useRegister, registerSchema, RegisterFormValues, useAuthModalStore } from "@/features/auth";
import { ApiError } from "@/types/api";
import { GoogleSignInButton } from "./GoogleSignInButton";

export function SignupForm() {
  const { isSignupModalOpen, closeSignupModal, openLoginModal, openOtpModal } = useAuthModalStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate: signup, isPending } = useRegister();

  const onSubmit = (data: RegisterFormValues) => {
    signup(data, {
      onSuccess: () => {
        openOtpModal(data.email);
      },
      onError: (err: unknown) => {
        const error = err as ApiError;
        toast.error(error.message || "Registration failed");
      },
    });
  };

  return (
    <Dialog open={isSignupModalOpen} onOpenChange={(open) => !open && closeSignupModal()}>
      <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-sm" showCloseButton={false}>
        <ShadcnDialogTitle className="sr-only">Sign Up Modal</ShadcnDialogTitle>
        <ShadcnDialogDescription className="sr-only">Create a new account.</ShadcnDialogDescription>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl">Sign Up</CardTitle>
            <CardDescription>Create a new account to get started.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-full_name">Full Name</Label>
                <Input id="signup-full_name" placeholder="John Doe" {...register("full_name")} />
                {errors.full_name && <p className="text-sm text-destructive">{errors.full_name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input id="signup-email" type="email" placeholder="m@example.com" {...register("email")} />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input id="signup-password" type="password" {...register("password")} />
                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Creating account..." : "Sign Up"}
              </Button>
            </form>

            <div className="mt-4 flex items-center justify-between">
              <span className="w-full border-t border-border" />
              <span className="px-2 text-xs text-muted-foreground uppercase bg-background">Or continue with</span>
              <span className="w-full border-t border-border" />
            </div>

            <div className="mt-4">
              <GoogleSignInButton />
            </div>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => openLoginModal()}
                className="text-primary hover:underline font-medium"
              >
                Login
              </button>
            </p>
          </CardFooter>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
