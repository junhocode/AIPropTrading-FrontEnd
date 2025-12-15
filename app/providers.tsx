"use client";

import { Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/ThemeProvider/ThemeProvider";
import { themes } from "@/components/ThemeProvider/themes"; 

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"  
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      themes={themes.map((t) => t.value)}
    >
      <Toaster position="top-right" />
      <Suspense fallback={null}>{children}</Suspense>
    </ThemeProvider>
  );
}

export default Providers;