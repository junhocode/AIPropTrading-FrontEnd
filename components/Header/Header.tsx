"use-client";

import Link from "next/link";
import { Button } from "../ui/button";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";

interface Props {
  hideHeader: boolean;
  stickyHeader?: boolean;
}

const Header = ({ hideHeader }: Props) => {
  if (hideHeader) {
    return null;
  }

  return (
    <div className="border-b relative z-50 ">
      <div className="relative flex justify-between items-center h-16 mx-auto lg:container lg:px-16 xl:px-20 ">
        placeHolder
        <div className="flex gap-2 items-center">
          <Button
            variant="default"
            className="hidden lg:flex items-center justify-center h-6 text-xs px-3"
            asChild
          >
            <Link href="#">Sign in</Link>
          </Button>
          <Button
            variant="primary"
            className="hidden lg:flex items-center justify-center h-6 text-xs px-3"
            asChild
          >
            <Link href="#">Try demo</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default Header;
