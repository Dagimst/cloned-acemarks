import BlinkRelatedcollectionsItemsSection from "@/components/collections-italian-dress-shoes/sections/BlinkRelatedcollectionsItemsSection";
import GraphicIcon4 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon4";
import Breadcrumbs from "@/components/collections-italian-dress-shoes/layout/Breadcrumbs";

export default function ShopifySection() {
  return (
    <div id="shopify-section-template--20680909684979__main-collection-banner" className="shopify-section">
      <div
        className="collection-banner flex items-center text-center relative min-h-87.5 text-[color:#fff] mb-7.5"
        style={{ "--overlay-color-rgb": "0, 0, 0", "--overlay-opacity": "0.0" } as React.CSSProperties}
      >
        <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-w-full min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <div className="collection-banner--content py-10 px-0 relative z-[5] min-[768px]:py-20 min-[768px]:px-0 min-[768px]:my-0 min-[768px]:mx-auto min-[768px]:max-w-132.5 min-[768px]:text-[length:1rem]">
              <h1 className="collection-banner--title mb-0 font-[600]">
                Mens Italian Leather Dress Shoes Handcrafted in Italy
              </h1>
              <div className="collection-banner--description">
                <p className="text-[length:inherit] text-[color:inherit] mt-[15px] mb-0">
                  Ace Marks makes Italian dress shoes for men who know the difference between a shoe that looks good and
                  one that is built well. Every pair is handcrafted in Italy from full-grain Italian leather.
                  Fourth-generation artisans in Parabiago, Lombardy build each pair by hand. The collection covers the
                  full range of mens leather dress shoes across every major style and color. Black Cap Toe Oxfords for
                  formal occasions. Brown loafers and cognac wingtips for business and smart-casual wear.
                </p>
                <p className="text-[length:inherit] text-[color:inherit] mt-[15px] mb-0">
                  Each pair is built on Blake Flex construction with a hand-burnished, hand-dyed full-grain calfskin
                  upper. Leather is sourced from small-batch Italian tanneries in Veneto and Tuscany. Sleek profile,
                  light build, thin calfskin lining that breathes and molds to the foot. Cushioned leather insole for
                  arch support and all-day comfort. Available in D Medium and E Wide widths on select styles. The
                  Italian last shape is elongated, which is what gives the shoe its tailored look.
                </p>
              </div>
            </div>
            <div
              className="blink-rel-itms mt-2.5 mr-0 mb-5 ml-0 max-[769px]:relative"
              style={{ position: "relative" } as React.CSSProperties}
            >
              <div className="shopify-box bg-[color:rgba(0,0,0,0)] pt-2.5 pr-2.5 pb-2.5 pl-0 rounded-[10px] max-[769px]:pt-2.5 max-[769px]:pr-0 max-[769px]:pb-[px] max-[769px]:pl-0">
                <div
                  className="blink-relatedcollections shopify-box-2 my-0 mx-auto [-ms-overflow-style:none] [scrollbar-width:none] overflow-x-scroll justify-start flex min-[1024px]:m-0 min-[1024px]:flex! min-[1024px]:[align-items:left] min-[1024px]:h-auto! min-[1024px]:w-full"
                  hidden
                >
                  <BlinkRelatedcollectionsItemsSection />
                  <button className="reveal-arrow" aria-label="Show More">
                    <GraphicIcon4 />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="collection-banner--breadcrumbs text-left absolute top-0 left-0 right-0 z-[3]">
        <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <Breadcrumbs />
          </div>
        </div>
      </div>
    </div>
  );
}
