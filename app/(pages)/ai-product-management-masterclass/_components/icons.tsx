// Artwork for the AI Product Management masterclass page. Paths copied from the approved design.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function BridgeWide(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 1100 380" role="img" aria-label="A bridge labelled AI Product Manager joins an AI application to business value"><path d="M0 214h262l-14 40 10 38-18 40 8 48H0z" fill="#331709"/><path d="M1100 214H838l14 40-10 38 18 40-8 48h248z" fill="#B8450F"/> <g stroke="#F46720" strokeWidth="4" fill="none"><path d="M232 60Q550 270 868 60" strokeWidth="7"/><path d="M232 60L60 214M868 60l172 154" strokeWidth="7"/><path d="M272 85V200"/><path d="M312 106V200"/><path d="M351 124V200"/><path d="M391 139V200"/><path d="M431 150V200"/><path d="M470 158V200"/><path d="M510 163V200"/><path d="M550 165V200"/><path d="M590 163V200"/><path d="M630 158V200"/><path d="M669 150V200"/><path d="M709 139V200"/><path d="M749 124V200"/><path d="M788 106V200"/><path d="M828 85V200"/></g> <path d="M232 46v168M868 46v168" stroke="#331709" strokeWidth="16" strokeLinecap="round"/><rect x="180" y="200" width="740" height="56" rx="6" fill="#F46720"/> <g fontFamily="Manrope,sans-serif" fontWeight="800" textAnchor="middle"><text x="550" y="237" fontSize="27" fill="#1C0D05">AI Product Manager</text><g fontSize="25" fill="#fff"><text x="112" y="300">AI application</text><text x="980" y="300">Business value</text></g></g></svg>
  );
}

export function BridgeNarrow(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 340 270" role="img" aria-label="A bridge labelled AI Product Manager joins an AI application to business value"><path d="M0 134h84l-7 26 6 26-10 30 4 54H0z" fill="#331709"/><path d="M340 134h-84l7 26-6 26 10 30-4 54h77z" fill="#B8450F"/> <g stroke="#F46720" strokeWidth="2.500" fill="none"><path d="M66 32Q170 140 274 32" strokeWidth="5"/><path d="M66 32L8 134M274 32l58 102" strokeWidth="5"/><path d="M89 53V124"/><path d="M112 69V124"/><path d="M135 80V124"/><path d="M158 85V124"/><path d="M182 85V124"/><path d="M205 80V124"/><path d="M228 69V124"/><path d="M251 53V124"/></g> <path d="M66 24v110M274 24v110" stroke="#331709" strokeWidth="9" strokeLinecap="round"/><rect x="48" y="122" width="244" height="40" rx="5" fill="#F46720"/> <g fontFamily="Manrope,sans-serif" fontWeight="800" textAnchor="middle"><text x="170" y="148" fontSize="17" fill="#1C0D05">AI Product Manager</text><g fontSize="14" fill="#fff"><text x="37" y="196">AI</text><text x="37" y="215">app</text><text x="302" y="196">Business</text><text x="302" y="215">value</text></g></g></svg>
  );
}

export function CrossIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 30 30" aria-hidden><path d="M5 6c7 5 13 11 20 19M25 5C18 11 11 17 6 25" fill="none" stroke="#C22B16" strokeWidth="4" strokeLinecap="round"/></svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="27" cy="27" r="18"/><path d="M41 41l15 15M27 17v12M27 35.500v.5"/></svg>
  );
}

export function TargetIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="13"/><circle cx="32" cy="32" r="2.500"/></svg>
  );
}

export function DocumentIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M14 6h26l12 12v40H14z"/><path d="M40 6v12h12M22 30h20M22 39h20M22 48h12"/></svg>
  );
}

export function PrototypeIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="6" y="10" width="52" height="44" rx="5"/><path d="M6 21h52M15 32h16M15 41h11"/><path d="M38 31l14 6-6 2-2 6z"/></svg>
  );
}

export function EvaluationIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M8 14l5 5 8-9M8 33l5 5 8-9M9 49l10 9M19 49L9 58M30 15h26M30 34h26M30 53h26"/></svg>
  );
}

export function MetricsIcon(props: IconProps) {
  return (
    <svg {...props} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M8 8v48h48"/><path d="M18 44l11-12 9 7 16-20M44 19h10v10"/></svg>
  );
}
