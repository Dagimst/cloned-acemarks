export default function PressReleaseAutoplayListSection() {
  return (
    <div className="press-release-autoplay__list js-init-slider gap-22.5 py-9 px-0 relative flex items-center justify-center w-full [-ms-overflow-style:none] [scrollbar-width:none] max-[769px]:py-5 max-[769px]:px-0">
      <div className="press-release-autoplay__item my-0 mx-5 relative [transition:opacity_.3s_ease] opacity-[.5] max-[769px]:m-0">
        <a
          href="https://www.acemarks.com/pages/gdpr-privacy-policy"
          className="press-release-autoplay-list-link inset-0 absolute z-[1] [border:0] opacity-[0]"
          target="_blank"
        />
        <img
          src="/press-release-autoplay-list/businessinsider-320x.png"
          alt="Business Insider logo"
          className="my-0 mx-auto block h-[95px] object-contain max-[769px]:my-0 max-[769px]:mx-[15px] max-[769px]:h-[65px]"
        />
      </div>
      <div className="press-release-autoplay__item my-0 mx-5 relative [transition:opacity_.3s_ease] opacity-[.5] max-[769px]:m-0">
        <img
          src="/press-release-autoplay-list/coolmaterial-320x.png"
          alt="Cool Material logo"
          className="my-0 mx-auto block h-[95px] object-contain max-[769px]:my-0 max-[769px]:mx-[15px] max-[769px]:h-[65px]"
        />
      </div>
      <div className="press-release-autoplay__item my-0 mx-5 relative [transition:opacity_.3s_ease] opacity-[.5] max-[769px]:m-0">
        <img
          src="/press-release-autoplay-list/forbes-1-e7636bf6-cade-4b50-9e83-4352a636d235-320x.png"
          alt="Forbes logo"
          className="my-0 mx-auto block h-[95px] object-contain max-[769px]:my-0 max-[769px]:mx-[15px] max-[769px]:h-[65px]"
        />
      </div>
      <div className="press-release-autoplay__item my-0 mx-5 relative [transition:opacity_.3s_ease] opacity-[.5] max-[769px]:m-0">
        <img
          src="/press-release-autoplay-list/forbes-logo.png"
          alt="Footwear News logo"
          className="my-0 mx-auto block h-[95px] object-contain max-[769px]:my-0 max-[769px]:mx-[15px] max-[769px]:h-[65px]"
        />
      </div>
    </div>
  );
}
