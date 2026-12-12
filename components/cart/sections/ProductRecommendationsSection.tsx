import Header2 from "@/components/cart/layout/Header2";

export default function ProductRecommendationsSection() {
  return (
    <recently-viewed-products
      className="product-recommendations swipe-on-mobile pt-[var(--section-spacing-mobile,_0)] pb-[var(--section-spacing-mobile,_0)] hidden min-[768px]:pt-[var(--section-spacing-desktop,_0)] min-[768px]:pb-[var(--section-spacing-desktop,_0)]"
      data-product-handle=""
    >
      <Header2 />
      <ul className="products row medium-up-4 p-0 max-w-360 mr-[-.25rem] ml-[-.25rem] flex flex-row flex-wrap [list-style:none] max-[768px]:py-0 max-[768px]:px-[11px] max-[768px]:my-0 max-[768px]:mx-[-15px] max-[768px]:w-[calc(100%_+_30px)] max-[768px]:grid max-[768px]:[grid-gap:0] max-[768px]:[grid-auto-flow:column] max-[768px]:[grid-auto-columns:minmax(50%,1fr)] max-[768px]:overflow-x-auto max-[768px]:grid-cols-[repeat(auto-fill,minmax(50%,1fr))] max-[768px]:[scroll-snap-type:x_mandatory] max-[768px]:[scrollbar-width:none] max-[1200px]:p-0 max-[1200px]:m-0 max-[1200px]:w-full max-[1200px]:grid max-[1200px]:[grid-gap:0] max-[1200px]:[grid-auto-flow:column] max-[1200px]:[grid-auto-columns:minmax(33.33%,1fr)] max-[1200px]:overflow-x-auto max-[1200px]:grid-cols-[repeat(auto-fill,minmax(33.33%,1fr))] max-[1200px]:[scroll-snap-type:x_mandatory] max-[1200px]:[scrollbar-width:none]" />
    </recently-viewed-products>
  );
}
