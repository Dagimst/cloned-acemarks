import ProductCardQuickviewSection10 from "@/components/collections-italian-dress-shoes/sections/ProductCardQuickviewSection10";
import ProductCardInfoSection10 from "@/components/collections-italian-dress-shoes/sections/ProductCardInfoSection10";

export default function ProductCardSection10() {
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
          data-wlh-id="7479495655667"
          data-wlh-link="/products/penny-loafer-diablo-antique-dark-grey?variant=42177790902515"
          data-wlh-variantid="42177790902515"
          data-wlh-price="279.2"
          data-wlh-name={"Greg Penny Loafer Diablo Antique & Dark Grey"}
          data-wlh-image="//www.acemarks.com/cdn/shop/files/PennyLoaferDiabloAntique_DarkGrey.main_1024x.jpg?v=1748555579"
          className="wishlist-hero-custom-button absolute top-[5px] z-[21] rounded-[100%] w-[fit-content] right-[5px] left-auto"
          data-wlh-mode="icon_only"
          data-wlh-view="Collection"
          style={{ left: "auto" } as React.CSSProperties}
        />
        <a
          href="https://www.acemarks.com/collections/italian-dress-shoes/products/penny-loafer-diablo-antique-dark-grey"
          title={"Greg Penny Loafer Diablo Antique & Dark Grey"}
          className="product-featured-image-link overflow-hidden block relative h-0 pb-[var(--padding-bottom)]"
          style={{ "--padding-bottom": "112.50000000000001%" } as React.CSSProperties}
        >
          <img
            src="/product-card-section10/product-card-section10-1.jpg"
            alt="Front view of Penny Loafer in Diablo antique and dark grey leather showcasing its polished two-tone finish on a model’s feet"
            width="480"
            height="720"
            loading="lazy"
            className="productHoverImg absolute top-0 left-0 w-full h-full object-cover z-[5]"
            fetchPriority="auto"
            {...{ img_id: "43748309532915" }}
          />
          <img
            src="/product-card-info-section9/product-card-info-section9-1.jpg"
            alt="Side view of Penny Loafer Diablo Antique and Dark Grey showcasing the loafer silhouette on a white background"
            width="480"
            height="540"
            loading="lazy"
            className="product-primary-image absolute top-0 left-0 w-full h-full object-cover z-[5]"
            fetchPriority="auto"
            {...{ img_id: "34607212921075" }}
          />
          <div className="product-arrival"> </div>
          <ProductCardQuickviewSection10 />
          <ul className="product-secondary-images-nav p-0 m-0 [list-style:none] absolute left-0 bottom-[55px] w-full flex z-[20] opacity-[0] justify-center [transition:all_.25s_linear]">
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
          </ul>
        </a>
      </figure>
      <ProductCardInfoSection10 />
    </product-card>
  );
}
