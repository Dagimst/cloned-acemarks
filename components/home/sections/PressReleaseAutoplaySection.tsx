import PressReleaseAutoplayListSection from "@/components/home/sections/PressReleaseAutoplayListSection";

export default function PressReleaseAutoplaySection() {
  return (
    <press-release-autoplay className="press-release-autoplay__container" data-autoplay="true" data-autoplay-speed="10">
      <p className="press-release-autoplay__title h3 [font-family:Montserrat,_sans-serif] not-italic font-[300] text-[color:#000000] [text-rendering:optimizeLegibility] text-[length:calc(var(--font-heading-scale)_*_26px)] leading-[normal] mt-0 mb-[1.25rem] tracking-[var(--font-heading-letter-spacing,_normal)] text-center uppercase min-[768px]:text-[length:calc(var(--font-heading-scale)_*_30px)] min-[1068px]:text-[length:calc(var(--font-heading-scale)_*_28px)] max-[769px]:text-[length:28px] max-[769px]:mb-[5px]">
        As featured in
      </p>
      <div className="press-release-autoplay__listWrapper my-0 mx-auto overflow-x-hidden w-[58.5%] [-ms-overflow-style:none] [scrollbar-width:none] min-[769px]:[-webkit-mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)] min-[769px]:[-webkit-mask-repeat:no-repeat] min-[769px]:[-webkit-mask-size:100%_100%] min-[769px]:[mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)] min-[769px]:[mask-repeat:no-repeat] min-[769px]:[mask-size:100%_100%] max-[1025px]:w-[90%] max-[769px]:w-full">
        <PressReleaseAutoplayListSection />
      </div>
    </press-release-autoplay>
  );
}
