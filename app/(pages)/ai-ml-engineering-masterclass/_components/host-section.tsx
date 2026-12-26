import Image from "next/image";
import { cn } from "@/lib/utils";
import { instructor } from "./content";
import { hand, reveal, slabs, wrap } from "./styles";
import { LogoSlabs, PersonIcon } from "./icons";

/** Host introduction. Name, experience and photo come from `instructor` in content.ts. */
export function HostSection() {
  return (
    <section id="host" className="relative isolate overflow-x-clip pb-[clamp(110px,12vw,150px)] pt-[clamp(100px,11vw,140px)]">
      <LogoSlabs className={cn(slabs, "bottom-[clamp(120px,12vw,220px)] left-[clamp(-200px,-9vw,-70px)] [transform:scaleX(-1)_rotate(-4deg)] max-[700px]:left-[-130px]")} />
      <div className={wrap}>
        <p data-reveal className={cn(reveal, hand, "mx-auto mb-1.5")}>{instructor.name}</p>
        <h2
          data-reveal
          className={cn(
            reveal,
            "relative z-[2] whitespace-nowrap pt-[.1em] text-center font-[family-name:var(--font-melodrama)] text-[min(clamp(80px,12.3vw,157px),19vw)] font-medium uppercase leading-[.7] tracking-[-1.3px] text-[var(--mc-heading)]",
          )}
        >
          Meet Me
        </h2>

        <div className="-mt-[34px] grid grid-cols-[minmax(0,646fr)_minmax(0,430fr)] items-center gap-[clamp(30px,5vw,63px)] max-[860px]:-mt-[18px] max-[860px]:grid-cols-1">
          <figure
            data-reveal
            className={cn(
              reveal,
              "relative m-0 grid aspect-[646/900] place-content-center justify-items-center gap-3.5 overflow-hidden bg-[radial-gradient(70%_55%_at_50%_38%,#F9C9A4_0%,rgba(249,201,164,0)_70%),linear-gradient(180deg,#F3D9C5_0%,#E2B796_100%)] p-6 text-center text-[#9A5A34] max-[860px]:mx-auto max-[860px]:w-full max-[860px]:max-w-[460px]",
              "before:absolute before:inset-x-[-10%] before:bottom-[-18%] before:h-[46%] before:bg-[radial-gradient(60%_60%_at_50%_0%,rgba(244,103,32,.28),transparent_70%)] before:content-['']",
            )}
          >
            {instructor.photo ? (
              <Image src={instructor.photo} alt={instructor.name} fill sizes="(max-width: 860px) 460px, 646px" className="object-cover" />
            ) : (
              <>
                <PersonIcon className="relative size-[72px]" />
                <b className="relative text-[13px] font-bold uppercase leading-[1.3] tracking-[.14em]">[Instructor photograph]</b>
              </>
            )}
          </figure>

          <div data-reveal className={cn(reveal, "pt-[clamp(60px,7vw,100px)] max-[860px]:pt-0 [&_p]:mb-[1.5em] [&_p]:leading-[1.9] [&_strong]:font-extrabold")}>
            <h3 className="mb-[26px] text-balance font-[family-name:var(--font-melodrama)] text-[clamp(26px,2.6vw,32px)] font-medium leading-[1.25] text-[var(--mc-heading)]">
              Meet the Person Who’ll Be Taking You Through This Masterclass…
            </h3>
            <div className="mb-[26px] grid gap-1 rounded-2xl border border-[var(--mc-border)] bg-white px-5 py-[18px] [rotate:-1.4deg]">
              <b className="font-[family-name:var(--font-melodrama)] text-2xl font-medium leading-[1.2] text-[var(--mc-heading)]">{instructor.name}</b>
              <span className="text-[15px] font-semibold leading-[1.45] text-[#4a3f37]">{instructor.role}</span>
              <i className="mt-1 font-[family-name:var(--font-salt)] text-[13px] not-italic lowercase leading-[1.4] text-[var(--mc-orange-dark)]">
                {instructor.experience}
              </i>
            </div>
            <p className="text-lg">
              Hey there! I’m <strong>{instructor.name}</strong>.
            </p>
            <p>
              Over the years, I’ve worked with AI technologies to <strong>solve business problems</strong>,{" "}
              <strong>develop intelligent applications</strong> and <strong>engineer real-world AI systems</strong>.
            </p>
            <p>
              During this masterclass, I’ll be taking you behind the scenes to show you <strong>what modern AI Engineering looks like</strong>,{" "}
              <strong>what companies are looking for when hiring</strong> and what you need to learn to become a job-ready AI/ML Engineer.
            </p>
            <p>
              We’ll be exploring <strong>industry-grade projects, AI coding agents, AI System Design, real-world interview use cases</strong> and the
              skills you need to stay relevant in 2027 and beyond.
            </p>
            <p className="origin-left font-[family-name:var(--font-salt)] text-[17px] !leading-[1.6] text-[var(--mc-orange-dark)] [rotate:-1.5deg]">
              I’ll also be answering your questions live.
            </p>
            <p className="mt-[1.4em]">I look forward to meeting you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
