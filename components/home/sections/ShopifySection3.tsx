import GalleryItem from "@/components/home/ui/GalleryItem";

export default function ShopifySection3() {
  return (
    <div id="shopify-section-template--20680908407027__gallery_f8LVcR" className="shopify-section section-gallery">
      <div className="row p-0 max-w-[none] mr-auto ml-auto flex flex-row flex-wrap">
        <div className="small-12 columns p-0 grow-0 shrink-0 basis-full min-w-0 max-w-full">
          <div
            className="gallery text-center mt-[var(--section-spacing-mobile,_0)] mb-[var(--section-spacing-mobile,_0)] min-[768px]:mt-[var(--section-spacing-desktop,_0)] min-[768px]:mb-[var(--section-spacing-desktop,_0)]"
            style={
              {
                "--gallery-columns": "2",
                "--overlay-color-rgb": "0,0,0",
                "--overlay-opacity": "0.15",
              } as React.CSSProperties
            }
          >
            <div className="gallery__inner my-7.5 mx-auto grid [grid-gap:30px] min-[768px]:grid-cols-[repeat(var(--gallery-columns),1fr)]">
              <div className="gallery__item">
                <figure
                  className={
                    'aspect-ratio overflow-hidden relative w-full h-0 [background:var(--color-accent)] pb-[var(--ratio-percent)] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-full after:z-[11] after:[background:rgba(var(--overlay-color-rgb),var(--overlay-opacity))]'
                  }
                  style={{ "--ratio-percent": "112.44612068965516%" } as React.CSSProperties}
                >
                  <img
                    src="/shopify-section3/shopify-section3-1.png"
                    alt="Man in a navy suit wears black dress shoes and burgundy and green striped socks while seated in a library with a globe"
                    width="1856"
                    height="2087"
                    loading="lazy"
                    className="absolute top-0 left-0 w-full h-full z-[10] object-cover"
                    fetchPriority="auto"
                    {...{ img_id: "46165085192435" }}
                  />
                  <GalleryItem
                    link="https://www.acemarks.com/collections/5-ways-to-style-a-suit"
                    title="One Suit. Five Ways to Be You."
                    description="A great suit is only the beginning. Explore five ways iconic Italian footwear completes the uniform."
                    link2="https://www.acemarks.com/collections/5-ways-to-style-a-suit"
                    label="DISCOVER THE STYLES"
                    text="DISCOVER THE STYLES"
                  />
                </figure>
              </div>
              <div className="gallery__item">
                <figure
                  className={
                    'aspect-ratio overflow-hidden relative w-full h-0 [background:var(--color-accent)] pb-[var(--ratio-percent)] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-full after:z-[11] after:[background:rgba(var(--overlay-color-rgb),var(--overlay-opacity))]'
                  }
                  style={{ "--ratio-percent": "112.44612068965516%" } as React.CSSProperties}
                >
                  <img
                    src="/shopify-section3/brown-antique.png"
                    alt="A man wearing a navy blazer, striped t-shirt, and men's brown Italian leather boots sits on a vintage motorcycle in a narrow cobblestone alley."
                    width="1856"
                    height="2087"
                    loading="lazy"
                    className="absolute top-0 left-0 w-full h-full z-[10] object-cover"
                    fetchPriority="auto"
                    {...{ img_id: "41584716022003" }}
                  />
                  <GalleryItem
                    link="https://www.acemarks.com/collections/brown-antique"
                    title="The Art of the Antique"
                    description="Brown doesn’t have to play it safe. Discover hand-burnished Italian leather with dramatic depth, unexpected contrast, and a distinctly modern attitude."
                    link2="https://www.acemarks.com/collections/brown-antique"
                    label="SHOP BROWN ANTIQUE"
                    text="SHOP BROWN ANTIQUE"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
