import "@tanstack/react-query";
import type { ApiError } from "@/types/api";

declare module "*.css";

// TanStack Query v5 Type Augmentation
declare module "@tanstack/react-query" {
  interface Register {
    defaultError: ApiError;
  }
}
