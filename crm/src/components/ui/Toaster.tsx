"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="top-center"
      visibleToasts={3}
      gap={10}
      toastOptions={{
        unstyled: true,
        duration: 4500,
        classNames: {
          toast: "toast",
          title: "toast-title",
          description: "toast-desc",
          actionButton: "toast-action",
          icon: "toast-icon",
          success: "toast-success",
          error: "toast-error",
          info: "toast-info",
          loading: "toast-loading",
        },
      }}
    />
  );
}
