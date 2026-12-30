// Artwork for the AI FDE thank-you page. Paths copied from the approved design.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function CommunityAvatar(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 532 426"><path fill="#B8450F" fillRule="evenodd" d="M532,396L527,384L451,253L441,245L427,243L18,376L6,384L1,394L0,403L5,416L11,422L21,426L170,426L338,318L356,311L370,311L383,315L395,323L404,334L409,345L411,356L414,426L512,426L520,423L526,418L532,406Z M400,179L375,135L368,128L359,124L348,124L124,198L115,208L85,260L80,272L81,283L84,290L92,298L98,301L109,302L388,211L397,203L400,197Z M278,2L272,0L260,0L251,4L245,10L197,93L193,103L193,113L196,121L205,130L217,134L232,131L308,106L315,102L321,95L324,88L323,72L288,11Z"/></svg>
  );
}

export function LinkPreviewArt(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 240 118"><rect width="240" height="118" fill="#2A1911"/><circle cx="195" cy="28" r="70" fill="#B8450F"/><circle cx="120" cy="59" r="25" fill="#FFF4EA"/><path d="M112 46l22 13-22 13z" fill="#B8450F"/></svg>
  );
}

export function TicketBarcode(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 40 200" aria-hidden><g fill="#331709"><path d="M4 0h32v5H4zM4 9h32v2H4zM4 15h32v8H4zM4 27h32v3H4zM4 35h32v2H4zM4 42h32v9H4zM4 55h32v3H4zM4 62h32v5H4zM4 72h32v2H4zM4 78h32v8H4zM4 91h32v3H4zM4 98h32v2H4zM4 105h32v7H4zM4 116h32v3H4zM4 124h32v9H4zM4 137h32v2H4zM4 144h32v5H4zM4 153h32v3H4zM4 161h32v8H4zM4 173h32v2H4zM4 180h32v6H4zM4 191h32v3H4zM4 197h32v3H4z"/></g></svg>
  );
}

export const giftIcons = [
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M8 24h48v11H8zM12 35v21h40V35M32 24v32M32 24c-4-9-10-14-15-11-5 4 2 11 15 11zM32 24c4-9 10-14 15-11 5 4-2 11-15 11z"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="52" r="5"/><path d="M17 52h26a9 9 0 0 0 0-18H22a9 9 0 0 1 0-18h18"/><path d="M42 28V6l13 6-13 6"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M32 6l7 15 16 2-12 11 3 17-14-8-14 8 3-17L9 23l16-2z"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="6" y="11" width="52" height="42" rx="5"/><path d="M6 22h52M22 31l-8 7 8 7M42 31l8 7-8 7M35 30l-6 16"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="6" y="19" width="52" height="36" rx="5"/><path d="M23 19v-8h18v8M6 34h52M28 34v6h8v-6"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M52 27A21 21 0 0 0 14 21M12 37a21 21 0 0 0 38 6"/><path d="M13 9v13h13M51 55V42H38"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="20" cy="22" r="8"/><circle cx="46" cy="25" r="6"/><path d="M5 52c1-12 7-17 15-17s14 5 15 17M41 37c9-2 16 3 18 13"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M14 7h26l11 11v39H14zM40 7v11h11M22 30l4 4 7-8M22 45l4 4 7-8M40 31h4M40 46h4"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="32" cy="32" r="25"/><path d="M7 32h50M32 7c9 8 12 16 12 25s-3 17-12 25c-9-8-12-16-12-25S23 15 32 7z"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M27 37a12 12 0 0 0 17 0l9-9a12 12 0 0 0-17-17l-5 5M37 27a12 12 0 0 0-17 0l-9 9a12 12 0 0 0 17 17l5-5"/></svg>,
  (props: IconProps) => <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="32" cy="14" r="7"/><circle cx="13" cy="48" r="7"/><circle cx="51" cy="48" r="7"/><path d="M28 20L17 42M36 20l11 22M20 48h24"/></svg>,
];
