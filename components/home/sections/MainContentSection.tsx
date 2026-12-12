import SlideshowSection from "@/components/home/sections/SlideshowSection";
import PressReleaseAutoplaySection from "@/components/home/sections/PressReleaseAutoplaySection";
import ShopifySection from "@/components/home/sections/ShopifySection";
import ShopifySection2 from "@/components/home/sections/ShopifySection2";
import ShopifySection3 from "@/components/home/sections/ShopifySection3";
import UgcMediaSection from "@/components/home/sections/UgcMediaSection";
import ShopifySection4 from "@/components/home/sections/ShopifySection4";
import MainContentItem, { type MainContentItemProps } from "@/components/home/ui/MainContentItem";
import mainContentItemsContent from "@/content/home-main-content-items.json";

const mainContentItems = mainContentItemsContent as MainContentItemProps[];

export default function MainContentSection() {
  return (
    <div role="main" id="main-content" className="flex grow shrink basis-[0%] flex-col">
      <section id="shopify-section-template--20680908407027__custom_liquid_rTPzPR" className="shopify-section h-0">
        <h1 className="hide_h1 opacity-[0] h-0">Ace Marks</h1>
      </section>
      <div
        id="shopify-section-template--20680908407027__16479477632637c9a7"
        className="shopify-section section-slideshow"
      >
        <div className="row p-0 max-w-[none] mr-auto ml-auto flex flex-row flex-wrap">
          <div className="small-12 columns p-0 grow-0 shrink-0 basis-full min-w-0 max-w-full">
            <SlideshowSection />
          </div>
        </div>
      </div>
      <div id="shopify-section-template--20680908407027__rich_text_4wj7zA" className="shopify-section">
        <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <div
              className="rich-text text-center pt-0 pb-0 [background:var(--color-bg,_var(--bg-body))] text-[color:var(--color-text,_var(--color-body))]"
              style={
                {
                  "--color-bg": "rgba(0,0,0,0)",
                  "--color-text": "#151515",
                  "--solid-button-background": "#151515",
                  "--outline-button-label": "#151515",
                  "--solid-button-label": "#ffffff",
                  "--bg-body": "rgba(0,0,0,0)",
                  "--color-accent": "#151515",
                  "--color-accent-rgb": "21, 21, 21",
                } as React.CSSProperties
              }
            >
              <div className="rich-text__inner py-0 px-5 my-0 mx-auto max-w-155">
                <h3 className="h3 [font-family:Montserrat,_sans-serif] not-italic font-[300] text-[color:inherit] [text-rendering:optimizeLegibility] text-[length:calc(var(--font-heading-scale)_*_26px)] leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_30px))] mt-0 mb-[1.25rem] tracking-[var(--font-heading-letter-spacing,_normal)] min-[768px]:text-[length:calc(var(--font-heading-scale)_*_30px)] min-[768px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_38px))] min-[1068px]:text-[length:calc(var(--font-heading-scale)_*_28px)] min-[1068px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_42px))]">
                  Ace Marks Shoes Are Built For The Modern Gentleman
                </h3>
                <div className="rte mb-[35px]">
                  <p className="mb-0">
                    No middlemen, fair pricing, luxury craftsmanship. The Italian craftsmen at Ace Marks are the same
                    men and women who work for some of the most renowned luxury shoe brands in the world. Ace Marks
                    craftsmanship is deeply rooted in Italian shoemaking tradition and has been thriving for four
                    generations. Ace Marks combines traditional construction with innovative design and bold attitude.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section
        id="shopify-section-template--20680908407027__press_release_slider_pwdYEP"
        className="shopify-section press-release-autoplay bg-[color:rgba(0,0,0,0)] pt-0 pb-0 max-[769px]:pt-0 max-[769px]:pb-0"
      >
        <PressReleaseAutoplaySection />
      </section>
      <div id="shopify-section-template--20680908407027__spacer_Qc3RwT" className="shopify-section">
        <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <div
              className={
                'spacer relative h-[var(--spacer-mobile,_50px)] before:content-["_"] before:table before:[clear:both] after:content-["_"] after:table after:[clear:both] min-[768px]:h-[var(--spacer-desktop,_100px)]'
              }
              style={{ "--spacer-mobile": "50px", "--spacer-desktop": "30px" } as React.CSSProperties}
            />
          </div>
        </div>
      </div>
      <ShopifySection />
      <ShopifySection2 />
      <div
        id="shopify-section-template--20680908407027__image_with_text_wVD8Yx"
        className="shopify-section section-image-with-text"
      >
        <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <div
              className="image-with-text text-left mt-[var(--section-spacing-mobile,_0)] mb-[var(--section-spacing-mobile,_0)] flex flex-wrap items-center [background:var(--color-bg,_#fff)] min-[768px]:mt-[var(--section-spacing-desktop,_0)] min-[768px]:mb-[var(--section-spacing-desktop,_0)] min-[768px]:flex-nowrap"
              style={
                {
                  "--color-bg": "#ffffff",
                  "--color-text": "#151515",
                  "--color-text-rgb": "21, 21, 21",
                  "--solid-button-background": "#151515",
                  "--outline-button-label": "#151515",
                  "--solid-button-label": "#ffffff",
                  "--bg-body": "#ffffff",
                  "--color-border": "#e2e2e2",
                } as React.CSSProperties
              }
            >
              <div className="image-with-text__image grow-0 shrink-0 w-full min-[768px]:w-[50%]">
                <div
                  className="image-with-text__image-media overflow-hidden relative w-full pb-[var(--ratio-percent)]"
                  style={{ "--ratio-percent": "125.0%" } as React.CSSProperties}
                >
                  <video
                    id="Video-template--20680908407027__image_with_text_wVD8Yx"
                    playsInline
                    loop
                    preload="none"
                    muted
                    data-lazy-autoplay=""
                    poster="/main-content/main-content-1.jpg"
                    aria-label="Video of a variety of men's Italian leather dress shoes, brown leather loafers, black and brown leather dress shoes, wingtips, cap-toe oxfords and monkstraps"
                    className="absolute top-0 left-0 h-full w-full object-cover"
                  >
                    <source src="/main-content/main-content-3.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
              <div className="image-with-text__content p-[25px] w-full grow min-[768px]:p-[45px] min-[768px]:w-[50%] min-[1068px]:p-17.5">
                <div className="image-with-text__content--inner my-0 mx-auto max-w-150">
                  <p className="subheading text-[length:.8125rem] tracking-[.4em] mb-5 uppercase font-[500] text-[color:var(--color-text,_--color-body)] min-[768px]:text-[length:.9375rem]">
                    Made for every moment
                  </p>
                  <h3 className="h3 [font-family:Montserrat,_sans-serif] not-italic font-[300] text-[color:var(--color-text,_--color-body)] [text-rendering:optimizeLegibility] text-[length:calc(var(--font-heading-scale)_*_26px)] leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_30px))] mt-0 mb-[1.25rem] tracking-[var(--font-heading-letter-spacing,_normal)] min-[768px]:text-[length:calc(var(--font-heading-scale)_*_30px)] min-[768px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_38px))] min-[1068px]:text-[length:calc(var(--font-heading-scale)_*_28px)] min-[1068px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_42px))]">
                    Shop By Occasion
                  </h3>
                  <div className="rte description-size--medium">
                    <p className="text-[color:var(--color-text,_--color-body)]">
                      Style that works wherever life takes you — from office hours to off-duty, wedding season to
                      weekend escapes.
                    </p>
                  </div>
                  <a
                    className="button"
                    href="https://www.acemarks.com/collections/shop-by-ocassion"
                    role="button"
                    title="Shop Now"
                  >
                    <span>Shop Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="shopify-section-template--20680908407027__large_image_with_text_KHggLw" className="shopify-section">
        <div id="section--template--20680908407027__large_image_with_text_KHggLw" className="large-image-text ">
          <div className="large-img-container">
            <a href="https://www.acemarks.com/collections/quick-ship">
              <img
                src="/main-content/vintage-re-issue-hero-banner-desk.jpg"
                alt="A close-up of a person wearing a men's black Italian leather lace-up oxford dress shoes, with blue trousers and yellow-and-brown striped socks, seated in a book-filled room."
                width="1943"
                height="694"
                loading="lazy"
                className="large-img"
                fetchPriority="auto"
                {...{ img_id: "46357322629363" }}
              />
            </a>
            <div className="large-img-content__wrapper justify-start items-center">
              <div className="large-img-content text-left w-auto max-w-[90%]">
                <h3 className="text-[length:35px]">QUICK SHIP</h3>
                <p>Less waiting, same Italian craftsmanship.</p>
                <a href="https://www.acemarks.com/collections/quick-ship" className="large-img-btn">
                  {"EXPLORE QUICK SHIP "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ShopifySection3 />
      <div id="shopify-section-template--20680908407027__176367636628fb7a10" className="shopify-section">
        <div
          id="shopify-block-ATG9KZ1NncE01K3JFa__okendo_reviews_badge_6p8UjC"
          className="shopify-block shopify-app-block"
        >
          <div className="okeReviews--center text-center">
            <div data-oke-badge="" />
          </div>
        </div>
      </div>
      <div id="shopify-section-template--20680908407027__1763677952f1bc9671" className="shopify-section">
        <div
          id="shopify-block-ATUlQVmE4SzJUaGkwa__okendo_reviews_carousel_KyXeCF"
          className="shopify-block shopify-app-block"
        >
          <div data-oke-carousel="" data-oke-hide-header="true" />
        </div>
      </div>
      <div id="shopify-section-template--20680908407027__blocks_rK4Pcg" className="shopify-section">
        <div className="main-content-box gap-10 py-10 px-5 my-0 mx-auto grid grid-cols-[1fr_1fr] items-start max-w-500 max-[990px]:gap-7.5 max-[990px]:grid-cols-[1fr]">
          <div className="main-content-box-2 sticky top-5 max-[990px]:relative max-[990px]:top-0">
            <div className="main-content-box-3 overflow-hidden relative w-full pb-[56.25%] bg-[color:#f4f4f4] rounded-[8px]">
              <iframe
                src={
                  "https://www.youtube-nocookie.com/embed/GHbw7RgnhYE?autoplay=1&mute=1&playsinline=1&controls=0&loop=1&playlist=GHbw7RgnhYE&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&showinfo=0&enablejsapi=1&vq=hd1080"
                }
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                loading="lazy"
                style={
                  { width: "100%", aspectRatio: "16/9", display: "block", pointerEvents: "none" } as React.CSSProperties
                }
                className="absolute top-0 left-0 w-full h-full"
              />
            </div>
          </div>
          <div className="main-content-box-4 gap-10 flex flex-col">
            {mainContentItems.map((item, i) => (
              <MainContentItem key={i} {...item} />
            ))}
          </div>
        </div>
      </div>
      <div id="shopify-section-template--20680908407027__spacer_Rgtw7g" className="shopify-section">
        <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <div
              className={
                'spacer relative h-[var(--spacer-mobile,_50px)] before:content-["_"] before:table before:[clear:both] after:content-["_"] after:table after:[clear:both] min-[768px]:h-[var(--spacer-desktop,_100px)]'
              }
              style={{ "--spacer-mobile": "50px", "--spacer-desktop": "25px" } as React.CSSProperties}
            />
          </div>
        </div>
      </div>
      <section
        id="shopify-section-template--20680908407027__ugc_media_g3hRQy"
        className="shopify-section block pt-10 pr-0 pb-[75px] pl-0 [border-bottom:1px_solid_#000] bg-[color:#f3f2f2]"
      >
        <UgcMediaSection />
      </section>
      <ShopifySection4 />
    </div>
  );
}
