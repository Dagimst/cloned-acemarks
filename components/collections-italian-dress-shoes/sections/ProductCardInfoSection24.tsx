import Border from "@/components/collections-italian-dress-shoes/ui/Border";
import Price from "@/components/collections-italian-dress-shoes/ui/Price";

export default function ProductCardInfoSection24() {
  return (
    <div className="product-card-info leading-[1]">
      <div className="extra-product-text">{" Wingtip Vincent "}</div>
      <h2>
        <a
          href="https://www.acemarks.com/products/wingtip-diablo-antique-and-dark-grey"
          title="Vincent Wingtip Diablo Antique And Dark Grey"
          className="product-card-title text-[length:calc(var(--font-product-title-scale,_1)_*_.9375rem)] leading-[calc(var(--font-product-title-line-height-scale,_1)_*_1.5)] font-[500] block mb-[5px]"
        >
          Vincent Wingtip Diablo Antique And Dark Grey
        </a>
      </h2>
      <div data-oke-star-rating="" data-oke-reviews-product-id="shopify-7475641975027">
        <div
          data-oke-reviews-version="0.107.2"
          data-oke-container=""
          className="okeReviews text-[length:var(--oke-text-regular)] font-[400] [font-family:var(--oke-text-fontFamily)] leading-[1.6] inline-block pt-[var(--oke-starRating-spaceAbove)] pb-[var(--oke-starRating-spaceBelow)]"
        >
          <Border
            text=" 4.8 "
            style={{ width: "96.4706%" } as React.CSSProperties}
            text2="Rated 4.8 out of 5 stars"
            text22="199"
          />
        </div>
      </div>
      <div
        className="yotpo-widget-instance "
        data-yotpo-instance-id="536344"
        data-yotpo-product-id="7475641975027"
        data-yotpo-cart-product-id=""
        data-yotpo-section-id="collection"
      />
      <Price text=" $349 " text2="$279" />
    </div>
  );
}
