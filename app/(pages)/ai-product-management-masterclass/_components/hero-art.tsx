/** Hero card illustration: a support-bot chat with a wrong answer, and an evaluation card showing it failing. */
export function HeroArt() {
  const card = "block rounded-[18px] text-[15px] font-semibold leading-normal";
  return (
    <span aria-hidden className="relative grid pb-4">
      <span className={`${card} w-[84%] bg-[#FFF4EA] px-5 pb-[84px] pt-5 text-[var(--sp-ink)] [rotate:-2deg] max-[700px]:w-[94%]`}>
        <i className="mb-3.5 block border-b border-[#E9CDB8] pb-3 font-extrabold not-italic">AI support agent</i>
        <i className="ml-auto block w-max max-w-[88%] rounded-[14px_14px_3px_14px] bg-[#F9C6A2] px-3.5 py-2.5 not-italic">When will my refund arrive?</i>
        <i className="mt-2.5 block w-max max-w-[92%] rounded-[14px_14px_14px_3px] bg-white px-3.5 py-2.5 not-italic">
          Your refund arrived on{" "}
          <span className="whitespace-nowrap underline decoration-[#C22B16] decoration-wavy decoration-2 underline-offset-[5px]">31 February</span>.
        </i>
      </span>
      <span
        className={`${card} relative -mt-[62px] w-[74%] justify-self-end border border-[#7A3A1C] bg-[#2A130A] px-5 pb-5 pt-[18px] shadow-[0_30px_50px_-22px_#000] [rotate:1.5deg] max-[700px]:w-[86%]`}
      >
        <i className="mb-1.5 block font-extrabold not-italic">AI evaluation</i>
        {[
          ["Accuracy", "Failed", true],
          ["Customer trust", "Falling", true],
          ["Cost per answer", "Rising", false],
          ["Business value", "Unproven", false],
        ].map(([label, value, bad]) => (
          <i key={label as string} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-t border-[#55291A] py-[7px] not-italic text-[#FBE3D1]">
            {label}
            <em className={`font-extrabold not-italic ${bad ? "text-[#FF9C8A]" : "text-[#FFB07C]"}`}>{value}</em>
          </i>
        ))}
      </span>
    </span>
  );
}
