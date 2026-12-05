"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription as ShadcnDialogDescription, DialogTitle as ShadcnDialogTitle } from "@/components/ui/dialog";
import { useLogin, loginSchema, LoginFormValues, useAuthModalStore } from "@/features/auth";
import { ApiError } from "@/types/api";
import { GoogleSignInButton } from "./GoogleSignInButton";

export function LoginForm() {
  const router = useRouter();
  const { isLoginModalOpen, closeLoginModal, openSignupModal, openOtpModal, returnUrl } = useAuthModalStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate: login, isPending } = useLogin();

  const onSubmit = (data: LoginFormValues) => {
    login(data, {
      onSuccess: (res) => {
        if (res.requires_otp) {
          openOtpModal(data.email);
        } else {
          toast.success("Welcome back!");
          closeLoginModal();
          if (returnUrl && typeof window !== "undefined") {
            const current = window.location.pathname + window.location.search;
            if (returnUrl !== current) {
              router.push(returnUrl);
            }
          }
        }
      },
      onError: (err: unknown) => {
        const error = err as ApiError;
        toast.error(error.message || "Login failed");
      },
    });
  };

  return (
    <Dialog open={isLoginModalOpen} onOpenChange={(open) => !open && closeLoginModal()}>
      <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-sm" showCloseButton={false}>
        <ShadcnDialogTitle className="sr-only">Login Modal</ShadcnDialogTitle>
        <ShadcnDialogDescription className="sr-only">Login to your account.</ShadcnDialogDescription>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription>Enter your email below to login to your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input id="login-email" type="email" placeholder="m@example.com" {...register("email")} />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="login-password">Password</Label>
                  <button
                    type="button"
                    onClick={() => useAuthModalStore.getState().openForgotPasswordModal()}
                    className="text-xs text-primary hover:underline font-medium"
                  >
                    Forgot password?
                  </button>
                </div>
                <Input id="login-password" type="password" {...register("password")} />
                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Logging in..." : "Login"}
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
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => openSignupModal()}
                className="text-primary hover:underline font-medium"
              >
                Sign up
              </button>
            </p>
          </CardFooter>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
