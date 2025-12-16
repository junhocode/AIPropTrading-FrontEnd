"use client";

import { cn } from "@/components/ui/cn";
import SectionContainer from "../Layouts/SectionContainer";

interface FooterProps {
  className?: string;
  hideFooter?: boolean;
}

const Footer = (props: FooterProps) => {
  return (
    <footer
      className={cn(
        "bg-alternative",
        props.className
      )}
    >
      <h2 id="footerHeading" className="sr-only">
        Footer
      </h2>
      <SectionContainer height="none" className="py-8">
        <div className="border-default flex justify-between border-t pt-8">
          <small className="small">&copy; placeHolder</small>
        </div>
      </SectionContainer>
    </footer>
  );
};

export default Footer;
