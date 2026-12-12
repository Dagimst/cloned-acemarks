import FaqItem, { type FaqItemProps } from "@/components/collections-italian-dress-shoes/ui/FaqItem";
import faqItemsContent from "@/content/collections-italian-dress-shoes-faq-items.json";

const faqItems = faqItemsContent as FaqItemProps[];

export default function CollectionFaqSection() {
  return (
    <div className="collection-faq-section py-12 px-0 [background:#fff]">
      <div className="row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
        <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
          <h2 className="collection-faq__title text-[length:24px] font-[700] mb-6 text-[color:#000]">
            What Men Ask About Italian Dress Shoes
          </h2>
          <div className="collection-faq__list">
            {faqItems.map((item, i) => (
              <FaqItem key={i} {...item} />
            ))}
            <details className="faq-item py-4 px-0 [border-bottom:1px_solid_#e5e5e5]">
              <summary className="faq-item__question text-[length:16px] font-[600] cursor-pointer [list-style:none] flex justify-between items-center text-[color:#000] after:content-['+'] after:text-[length:20px] after:font-[400] after:[transition:transform_0.2s] after:shrink-0">
                What should I wear with Italian dress shoes from Ace Marks?
              </summary>
              <div className="faq-item__answer pt-3 pr-6">
                <p className="m-0 text-[length:15px] leading-[1.6] text-[color:#444]">
                  The pairing depends on the style and color. Oxfords and wholecuts belong with suits, dress pants, and
                  tailored trousers. Full stop. Derbies and monk straps work across business formal and smart casual.
                  They pair with chinos and a sport coat just as well as with a full suit. Loafers and Chelsea boots
                  cover the widest range. They handle everything from tailored separates to dark selvage denim without
                  looking out of place. Black leather dress shoes pair with charcoal, navy, and dark grey suits for
                  business professional and formal occasions. Brown leather dress shoes work with grey wool dress pants,
                  navy chinos, khaki, and most smart-casual outfits. Tan and cognac dress shoes pair best with lighter
                  suit colors, navy chinos, and warm-weather separates. The functionality of a single pair depends on
                  its versatility. A brown leather Derby or monk strap is often the most useful first pair in a working
                  wardrobe.
                </p>
                <p className="m-0 text-[length:15px] leading-[1.6] text-[color:#444]">
                  Looking for more Italian leather classics? Explore our [Wholecut
                  Oxfords](https://www.acemarks.com/collections/wholecuts), [Italian
                  loafers](https://www.acemarks.com/collections/loafers-shoes), [wingtip
                  shoes](https://www.acemarks.com/collections/wingtip-shoes), or the [new
                  arrivals](https://www.acemarks.com/collections/new-arrivals) collection.
                </p>
                <p className="m-0 text-[length:15px] leading-[1.6] text-[color:#444]">---</p>
                <p className="m-0 text-[length:15px] leading-[1.6] text-[color:#444]">
                  ## Optimization Notes (v2 - NLP score + AEO facts integrated)
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
