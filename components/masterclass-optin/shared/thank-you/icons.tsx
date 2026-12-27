// Icons used by the masterclass thank-you pages.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** WhatsApp logo (filled). */
export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 24 24" aria-hidden>
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

/** Chat bubble outline (used instead of the WhatsApp logo on the AI FDE page). */
export function ChatBubbleIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 20l1.400-4.200A8.300 8.300 0 1 1 8.600 19z" />
      <path d="M8.500 10.500h7M8.500 13.800h4.500" />
    </svg>
  );
}

/** Hand-drawn tick. */
export function HandTickIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 40 34" aria-hidden>
      <path d="M4 19c4 3 7 7 9 11C18 19 25 10 36 3" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Bold tick for progress steps. */
export function StepTickIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 40 34" aria-hidden>
      <path d="M5 18l10 11L35 5" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
