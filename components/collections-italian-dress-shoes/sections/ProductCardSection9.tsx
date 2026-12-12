import ProductCardQuickviewSection9 from "@/components/collections-italian-dress-shoes/sections/ProductCardQuickviewSection9";
import ProductCardInfoSection9 from "@/components/collections-italian-dress-shoes/sections/ProductCardInfoSection9";

export default function ProductCardSection9() {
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
          data-wlh-id="7479450173683"
          data-wlh-link="/products/penny-loafer-black-antique?variant=42177776517363"
          data-wlh-variantid="42177776517363"
          data-wlh-price="279.2"
          data-wlh-name="Greg Penny Loafer Black Antique"
          data-wlh-image="//www.acemarks.com/cdn/shop/files/PennyLoaferBlackAntique.main_1024x.jpg?v=1748555586"
          className="wishlist-hero-custom-button absolute top-[5px] z-[21] rounded-[100%] w-[fit-content] right-[5px] left-auto"
          data-wlh-mode="icon_only"
          data-wlh-view="Collection"
          style={{ left: "auto" } as React.CSSProperties}
        />
        <a
          href="https://www.acemarks.com/collections/italian-dress-shoes/products/penny-loafer-black-antique"
          title="Greg Penny Loafer Black Antique"
          className="product-featured-image-link overflow-hidden block relative h-0 pb-[var(--padding-bottom)]"
          style={{ "--padding-bottom": "112.50000000000001%" } as React.CSSProperties}
        >
          <img
            src="/product-card-section9/ams-2.jpg"
            alt="Three-quarter view of black antique leather penny loafer showcasing its classic silhouette against a concrete background"
            width="480"
            height="600"
            loading="lazy"
            className="productHoverImg absolute top-0 left-0 w-full h-full object-cover z-[5]"
            fetchPriority="auto"
            {...{ img_id: "43748294033651" }}
          />
          <img
            src="/product-card-section9/product-card-section9-2.jpg"
            alt="Side view of black antique penny loafer showcasing its leather upper and low heel on a light background"
            width="480"
            height="540"
            loading="lazy"
            className="product-primary-image absolute top-0 left-0 w-full h-full object-cover z-[5]"
            fetchPriority="auto"
            {...{ img_id: "34607201222899" }}
          />
          <div className="product-arrival"> </div>
          <ProductCardQuickviewSection9 />
          <ul className="product-secondary-images-nav p-0 m-0 [list-style:none] absolute left-0 bottom-[55px] w-full flex z-[20] opacity-[0] justify-center [transition:all_.25s_linear]">
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
            <li className="my-0 mx-1.5 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] inline-flex [background:var(--color-dots,_#fff)] w-1.5 h-1.5 opacity-[.6] rounded-[3px] pointer-events-none" />
          </ul>
        </a>
      </figure>
      <ProductCardInfoSection9 />
    </product-card>
  );
}
