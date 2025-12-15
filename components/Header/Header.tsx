"use-client";

import Link from "next/link";
import { Button } from "../ui/button";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";

interface Props {
  hideHeader: boolean;
  stickyHeader?: boolean;
}

const Header = ({ hideHeader }: Props) => {
  // const isLoggedIn = useIsLoggedIn()

  if (hideHeader) {
    return null;
  }

  return (
    <div className="border-b">
      <div className="relative flex justify-between items-center h-16 mx-auto lg:container lg:px-16 xl:px-20 ">
        placeHolder
        {/* {isLoggedIn ? (
          <>
            <Button className="hidden lg:block" asChild>
              <Link href="/dashboard/projects">Dashboard</Link>
            </Button>
          </>
        ) : ( */}
        <div className="flex gap-2">
          <Button variant="default" className="hidden lg:block" asChild>
            <Link href="#">Sign in</Link>
          </Button>
          <Button className="hidden lg:block" asChild>
            <Link href="#">Try demo</Link>
          </Button>

          {/* )} */}
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default Header;
