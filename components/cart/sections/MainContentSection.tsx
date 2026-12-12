import ShopifySection from "@/components/cart/sections/ShopifySection";
import ProductRecommendationsSection from "@/components/cart/sections/ProductRecommendationsSection";

export default function MainContentSection() {
  return (
    <div role="main" id="main-content" className="flex grow shrink basis-[0%] flex-col">
      <div id="shopify-section-template--20680908964083__main-cart" className="shopify-section cart-section">
        <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <div
              className="thb-cart-form py-10 px-0 my-0 mx-auto max-w-225 min-[1068px]:py-17.5 min-[1068px]:px-0"
              id="Cart"
              data-id="template--20680908964083__main-cart"
            >
              <div className="cart-empty py-10 px-0 my-0 mx-auto max-w-142.5 text-center min-[1068px]:py-25 min-[1068px]:px-0">
                <h1>Your cart is empty</h1>
                <p>Ready to find your new favorite products?</p>
                <a href="/" className="button main-content-continue-shopping">
                  <span>Continue shopping</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ShopifySection />
      <div id="shopify-section-template--20680908964083__recently-viewed-products" className="shopify-section">
        <div className="row py-0 px-[11px] max-w-[none] mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
          <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
            <ProductRecommendationsSection />
          </div>
        </div>
      </div>
    </div>
  );
}
