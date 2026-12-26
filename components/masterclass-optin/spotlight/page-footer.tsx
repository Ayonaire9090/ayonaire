import { AyonaireLogo } from "../shared/icons";
import { policyLinks } from "../shared/policy-links";

export function PageFooter() {
  const links = policyLinks.filter((link) => link.href);

  return (
    <footer className="bg-[var(--sp-ink)] px-6 pb-[60px] pt-[52px] text-center text-[15px] text-[#EBD9CC]">
      <AyonaireLogo className="mx-auto mb-[22px] block h-[clamp(36px,4vw,48px)] w-auto" />
      {links.length > 0 && (
        <p className="flex flex-wrap justify-center gap-x-6">
          {links.map((link) => (
            <a key={link.label} href={link.href!} className="underline-offset-4 hover:underline">
              {link.label}
            </a>
          ))}
        </p>
      )}
      <p>© {new Date().getFullYear()} Ayonaire Academy. All Rights Reserved.</p>
    </footer>
  );
}
