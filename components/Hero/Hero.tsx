"use client";

import { Button } from "@/components/ui/button";
import SectionContainer from "@/components/Layouts/SectionContainer";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="relative -mt-16.25">
      <SectionContainer className="pt-8 pb-10 md:pt-16 overflow-hidden">
        <div className="relative">
          <div className="mx-auto">
            <div className="mx-auto max-w-2xl lg:col-span-6 lg:flex lg:items-center justify-center text-center">
              <div className="relative z-10 lg:h-auto pt-22.5 lg:pt-22.5 lg:min-h-75 flex flex-col items-center justify-center sm:mx-auto md:w-3/4 lg:mx-0 lg:w-full gap-4 lg:gap-8">
                <div className="flex flex-col items-center">
                  <h1 className="text-foreground text-4xl sm:text-5xl sm:leading-none lg:text-7xl font-extrabold tracking-tight">
                    <span className="block text-foreground">
                      placeHolder text
                    </span>
                    <span className="text-brand block md:ml-0">
                      placeHolder brand text
                    </span>
                  </h1>
                  <p className="pt-2 text-foreground-muted my-3 text-sm sm:mt-5 lg:mb-0 sm:text-base lg:text-lg max-w-prose">
                    Lorem Ipsum. <br className="hidden md:block" />
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    asChild
                    variant="outline"
                    className="hover:ring-2 hover:ring-brand transition-all"
                  >
                    <Link href="/signin">Sign In</Link>
                  </Button>
                  <Button
                    asChild
                    variant="primary"
                  >
                    <Link href="/demo">Start Demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
};

export default Hero;
