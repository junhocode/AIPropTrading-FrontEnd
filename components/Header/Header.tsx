"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { cn } from "../ui/cn";

interface Props {
  hideHeader?: boolean;
  stickyHeader?: boolean;
}

const Header = ({ hideHeader, stickyHeader }: Props) => {
  if (hideHeader) {
    return null;
  }

  return (
    <div
      className={cn(
        "border-b z-50 w-full transition-colors duration-300",
        "bg-background/80 backdrop-blur-xl border-border",
        stickyHeader ? "sticky top-0" : "relative"
      )}
    >
      <div className="relative flex justify-between items-center h-16 mx-auto lg:container lg:px-16 xl:px-20 font-bold text-foreground">
        <Link href="/" className="text-xl tracking-tight">
          placeHolder
        </Link>
        <div className="flex gap-2 items-center">
          <Button
            variant="outline"
            className="hidden lg:flex items-center justify-center text-xs px-3 hover:ring-2 hover:ring-brand transition-all"
            size="xs"
            asChild
          >
            <Link href="/login">Sign in</Link>
          </Button>
          <Button
            variant="primary"
            className="hidden lg:flex items-center justify-center text-xs px-3"
            size="xs"
            asChild
          >
            <Link href="#">Start demo</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default Header;
