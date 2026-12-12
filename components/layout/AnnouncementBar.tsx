export default function AnnouncementBar() {
  return (
    <div
      className="announcement-bar--inner overflow-hidden py-0 px-[15px] max-w-[none] ml-auto mr-auto h-full flex items-center whitespace-nowrap text-[length:calc(var(--font-announcement-scale,_1)_*_13px)] font-[400] text-center min-[768px]:py-0 min-[768px]:px-12.5"
      style={{ "--marquee-speed": "30s" } as React.CSSProperties}
    >
      <div className="carousel my-0 mx-auto w-full max-w-125" data-autoplay="3000">
        <div className="announcement-bar--item carousel__slide py-0 px-5 w-full block whitespace-normal text-center items-center tracking-[.03em]">
          <a
            href="/policies/shipping-policy"
            target="_blank"
            className="text-[color:var(--color-announcement-bar-text,_#fff)]"
          >
            Free shipping on orders over $50
          </a>
        </div>
      </div>
    </div>
  );
}
