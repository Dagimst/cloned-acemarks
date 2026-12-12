export default function SlideshowSection() {
  return (
    <div
      className="slideshow carousel overflow-hidden mt-0 mb-0 flex [background:var(--color-body)]"
      data-dots="false"
      data-autoplay="8000"
      data-fade="true"
      data-transition="fade"
      style={{ "--dot-speed": "8s", "--color-text": "#fff" } as React.CSSProperties}
    >
      <div
        className="slideshow__slide carousel__slide text-center flex w-full h-full shrink-0 [background:var(--color-body)] text-[color:#fff] relative z-[1] [backface-visibility:hidden] min-[768px]:h-auto max-[768px]:h-auto"
        style={{ "--overlay-color-rgb": "0,0,0", "--overlay-opacity": "0.7" } as React.CSSProperties}
      >
        <div className="slideshow__slide-bg overflow-hidden [will-change:transform] relative top-0 left-0 w-full h-full z-[0]">
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet="/slideshow/holiday-sale-740x836-mobile-2.png 10w, /slideshow/holiday-sale-740x836-mobile-2.png 20w, /slideshow/holiday-sale-740x836-mobile-2.png 30w, /slideshow/holiday-sale-740x836-mobile-2.png 40w, /slideshow/holiday-sale-740x836-mobile-2.png 50w, /slideshow/holiday-sale-740x836-mobile-2.png 75w, /slideshow/holiday-sale-740x836-mobile-2.png 100w, /slideshow/holiday-sale-740x836-mobile-2.png 150w, /slideshow/holiday-sale-740x836-mobile-2.png 200w, /slideshow/holiday-sale-740x836-mobile-2.png 250w, /slideshow/holiday-sale-740x836-mobile-2.png 320w, /slideshow/holiday-sale-740x836-mobile-2.png 480w, /slideshow/holiday-sale-740x836-mobile-2.png 576w"
              sizes="(max-width: 2800px) 100vw, 2800px"
              width="740"
              height="836"
            />
            <source
              media="(min-width: 768px)"
              srcSet="/slideshow/holiday-sale-2800x1000-desktop-2.png 10w, /slideshow/holiday-sale-2800x1000-desktop-2.png 20w, /slideshow/holiday-sale-2800x1000-desktop-2.png 30w, /slideshow/holiday-sale-2800x1000-desktop-2.png 40w, /slideshow/holiday-sale-2800x1000-desktop-2.png 50w, /slideshow/holiday-sale-2800x1000-desktop-2.png 75w, /slideshow/holiday-sale-2800x1000-desktop-2.png 100w, /slideshow/holiday-sale-2800x1000-desktop-2.png 150w, /slideshow/holiday-sale-2800x1000-desktop-2.png 200w, /slideshow/holiday-sale-2800x1000-desktop-2.png 250w, /slideshow/holiday-sale-2800x1000-desktop-2.png 320w, /slideshow/holiday-sale-2800x1000-desktop-2.png 480w, /slideshow/holiday-sale-2800x1000-desktop-2.png 576w, /slideshow/holiday-sale-2800x1000-desktop-2.png 768w, /slideshow/holiday-sale-2800x1000-desktop-2.png 992w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1024w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1220w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1440w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1680w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1800w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1850w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1900w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1920w, /slideshow/holiday-sale-2800x1000-desktop-2.png 1980w, /slideshow/holiday-sale-2800x1000-desktop-2.png 2000w, /slideshow/holiday-sale-2800x1000-desktop-2.png 2180w"
              sizes="(max-width: 2800px) 100vw, 2800px"
              width="2800"
              height="1000"
            />
            <img
              src="/slideshow/holiday-sale-2800x1000-desktop-2.png"
              alt="Man sitting in room painted in red and white wearing a brown courduroy suit and button down shirt with red socks with men's brown Italian leather lace-up dress sneakers with white rubber soles."
              width="2800"
              height="1000"
              loading="eager"
              className="w-full h-full object-cover min-[768px]:object-cover max-[768px]:object-cover"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div
          className="slideshow__slide-overlay [will-change:opacity] absolute bottom-0 left-0 w-full top-0 z-[11] pointer-events-none [background:rgba(var(--overlay-color-rgb),var(--overlay-opacity))]"
          style={
            {
              background: "linear-gradient(180deg, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.4) 100%)",
            } as React.CSSProperties
          }
        />
        <div className="slideshow__slide-inner [will-change:opacity] flex shrink-0 absolute top-0 left-0 w-full h-full z-[15] pb-10 [transform:translateZ(0)] pt-[var(--header-height,_64px)] justify-center items-center min-[768px]:pb-[55px]">
          <div className="slideshow__slide-content p-[15px] z-[20] max-w-200 w-full min-[768px]:p-12.5 min-[1068px]:py-17.5 min-[1068px]:px-12.5">
            <p className="subheading text-[length:.8125rem] tracking-[.4em] mb-5 uppercase font-[500] opacity-[1] min-[768px]:text-[length:.9375rem]">
              THE HOLIDAY SALE STARTS NOW
            </p>
            <h1 className="split-text h1 [font-family:Montserrat,_sans-serif] not-italic font-[normal] text-[color:#fff] [text-rendering:optimizeLegibility] text-[length:calc(var(--font-heading-scale)_*_40px)] leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_48px))] mt-0 mb-[1.25rem] tracking-[var(--font-heading-letter-spacing,_normal)] min-[768px]:text-[length:calc(var(--font-heading-scale)_*_48px)] min-[768px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_56px))] min-[1068px]:text-[length:calc(var(--font-heading-scale)_*_52px)] min-[1068px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_60px))]">
              20% Off Sitewide
            </h1>
            <div className="button-overflow-container overflow-hidden inline-flex mr-[5px]">
              <a
                className="button white"
                href="https://www.acemarks.com/collections/bestsellers"
                role="button"
                title="Shop Now"
              >
                <span>Shop Now</span>
              </a>
            </div>
            <a
              href="https://www.acemarks.com/collections/bestsellers"
              className="slideshow__slide-content-link block absolute top-0 left-0 w-full h-full z-[21]"
              tabIndex={-1}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
