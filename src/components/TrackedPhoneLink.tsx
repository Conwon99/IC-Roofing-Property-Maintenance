import { useEffect, useState } from "react";
import type { MouseEventHandler, ReactNode } from "react";

const CANONICAL_PHONE_NUMBER = "07856094070";
const CANONICAL_PHONE_DISPLAY = "07856 094070";

const TRACKING_PHONE_NUMBER = "+447476958761";
const TRACKING_PHONE_DISPLAY = "07476 958761";

export type TrackedPhoneLinkProps = {
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /**
   * Render the link content with the (possibly swapped) phone text.
   * If omitted, the phone text is rendered as the link children.
   */
  renderContent?: (phoneText: string) => ReactNode;
  children?: ReactNode;
  /**
   * Optional aria-label override. Defaults to the visible phone text.
   */
  ariaLabel?: string;
};

export default function TrackedPhoneLink({
  className,
  onClick,
  renderContent,
  children,
  ariaLabel,
}: TrackedPhoneLinkProps) {
  const [phoneText, setPhoneText] = useState(CANONICAL_PHONE_DISPLAY);
  const [phoneHref, setPhoneHref] = useState(`tel:${CANONICAL_PHONE_NUMBER}`);

  useEffect(() => {
    // Swap after mount so search engines (initial HTML + JSON-LD) only see canonical,
    // while users see the tracking number after JavaScript loads.
    setPhoneText(TRACKING_PHONE_DISPLAY);
    setPhoneHref(`tel:${TRACKING_PHONE_NUMBER}`);
  }, []);

  return (
    <a
      href={phoneHref}
      onClick={onClick}
      className={className}
      aria-label={ariaLabel ?? phoneText}
    >
      {renderContent ? renderContent(phoneText) : children ?? phoneText}
    </a>
  );
}

