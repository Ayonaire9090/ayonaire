import { policyLinks } from "../shared/policy-links";

/** Minimal footer for opt-in pages (no navigation, so visitors stay focused on registering). */
export function PageFooter() {
  const links = policyLinks.filter((link) => link.href);

  return (
    <footer className="mx-auto max-w-[1200px] border-t border-[#E7CBB6] px-6 pb-10 pt-[30px] text-center text-[15px] leading-[1.6]">
      <b className="mb-2.5 block text-[13px] font-extrabold leading-none tracking-[.16em] text-[var(--mc-heading)]">AYONAIRE ACADEMY</b>
      {links.length > 0 && (
        <p className="flex flex-wrap justify-center gap-x-6">
          {links.map((link) => (
            <a key={link.label} href={link.href!} className="text-[var(--mc-orange-dark)] underline-offset-4 hover:underline">
              {link.label}
            </a>
          ))}
        </p>
      )}
      <p>© {new Date().getFullYear()} Ayonaire Academy.</p>
    </footer>
  );
}
