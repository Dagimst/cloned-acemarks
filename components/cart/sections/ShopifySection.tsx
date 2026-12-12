export default function ShopifySection() {
  return (
    <div id="shopify-section-template--20680908964083__product-recommendations" className="shopify-section">
      <div className="product_recommendations row py-0 px-[11px] max-w-[none] mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
        <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
          <product-recommendations
            className="product-recommendations swipe-on-mobile pt-0 pb-0 hidden"
            data-url={
              "/recommendations/products?section_id=template--20680908964083__product-recommendations&product_id=&limit=20"
            }
          />
        </div>
      </div>
    </div>
  );
}
