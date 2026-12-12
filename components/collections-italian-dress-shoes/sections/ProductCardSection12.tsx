import ProductCardQuickviewSection12 from "@/components/collections-italian-dress-shoes/sections/ProductCardQuickviewSection12";
import ProductCardInfoSection12 from "@/components/collections-italian-dress-shoes/sections/ProductCardInfoSection12";

export default function ProductCardSection12() {
  return (
    <product-card
      className="product-card text-center block relative mb-5 w-full min-[768px]:mb-7.5"
      data-availability="true"
      data-inventory-quantity="0"
    >
      <figure
        className="product-featured-image thb-hover overflow-hidden mb-[15px] relative z-[0] min-[768px]:mb-5"
        data-hover="true"
      >
        <span className="badge top left py-0 px-2.5 inline-flex items-center [background:var(--color-badge-sale,_#ee3a45)] text-[color:var(--color-badge-text,_#fff)] rounded-[var(--badge-corner-radius,_50px)] uppercase text-[length:10px] tracking-[.05em] font-[600] h-[23px] leading-[0] absolute z-[30] left-2 top-2 min-[768px]:left-4 min-[768px]:top-4">
          {"20% OFF "}
        </span>
        <div
          data-wlh-id="7479429103859"
          data-wlh-link="/products/penny-loafer-avio-antique-and-black-leather?variant=42177775173875"
          data-wlh-variantid="42177775173875"
          data-wlh-price="279.2"
          data-wlh-name="Greg Penny Loafer Avio Antique And Black Leather"
          data-wlh-image="//www.acemarks.com/cdn/shop/files/PennyLoaferAvioAntiqueAndBlackLeather.maincopy_1024x.jpg?v=1748552719"
          className="wishlist-hero-custom-button absolute top-[5px] z-[21] rounded-[100%] w-[fit-content] right-[5px] left-auto"
          data-wlh-mode="icon_only"
          data-wlh-view="Collection"
          style={{ left: "auto" } as React.CSSProperties}
        />
        <a
          href="https://www.acemarks.com/collections/italian-dress-shoes/products/penny-loafer-avio-antique-and-black-leather"
          title="Greg Penny Loafer Avio Antique And Black Leather"
          className="product-featured-image-link overflow-hidden block relative h-0 pb-[var(--padding-bottom)]"
          style={{ "--padding-bottom": "112.50000000000001%" } as React.CSSProperties}
        >
          <img
            src="/product-card-section12/copyof38882104-902157129974548-1871291966394728448.jpg"
            alt="Model wearing Avio Antique and Black leather penny loafers outdoors on a stone sidewalk"
            width="480"
            height="580"
            loading="lazy"
            className="productHoverImg absolute top-0 left-0 w-full h-full object-cover z-[5]"
            fetchPriority="auto"
            {...{ img_id: "43726061699315" }}
          />
          <img
            src="/product-card-section12/penny-loafer-avio-antique.jpg"
            alt="Penny Loafer Avio Antique And Black Leather - Ace Marks"
            width="480"
            height="540"
            loading="lazy"
            className="product-primary-image absolute top-0 left-0 w-full h-full object-cover z-[5]"
            fetchPriority="auto"
            {...{ img_id: "34607200534771" }}
          />
          <div className="product-arrival"> </div>
          <ProductCardQuickviewSection12 />
          <ul className="product-secondary-images-nav p-0 m-0 [list-style:none] absolute left-0 bottom-[55px] w-full flex z-[20] opacity-[0] justify-center [transition:all_.25s_linear]">
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
          </ul>
        </a>
      </figure>
      <ProductCardInfoSection12 />
    </product-card>
  );
}
