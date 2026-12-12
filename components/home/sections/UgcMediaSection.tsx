import UgcMediaListSection from "@/components/home/sections/UgcMediaListSection";

export default function UgcMediaSection() {
  return (
    <ugc-media className="ugc-media__wrapper" data-autoplay="true" data-autoplay-speed="5">
      <p className="ugc-media__title h4 py-0 px-2.5 [font-family:Montserrat,_sans-serif] not-italic font-[300] text-[color:#171717] [text-rendering:optimizeLegibility] text-[length:calc(var(--font-heading-scale)_*_20px)] leading-[normal] mt-0 mb-2.5 tracking-[0] uppercase text-center min-[1068px]:text-[length:calc(var(--font-heading-scale)_*_28px)] max-[769px]:text-[length:28px]">
        Styled by you
      </p>
      <p className="ugc-media__subtitle py-0 px-2.5 tracking-[.6px] text-[color:#666] mb-15 text-center max-[769px]:mb-12.5">
        TAG US @ACEMARKSSHOES
      </p>
      <UgcMediaListSection />
    </ugc-media>
  );
}
