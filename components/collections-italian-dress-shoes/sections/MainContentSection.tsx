import ShopifySection from "@/components/collections-italian-dress-shoes/sections/ShopifySection";
import ShopifySection2 from "@/components/collections-italian-dress-shoes/sections/ShopifySection2";
import ShopifySection3 from "@/components/collections-italian-dress-shoes/sections/ShopifySection3";

export default function MainContentSection() {
  return (
    <div role="main" id="main-content" className="flex grow shrink basis-[0%] flex-col">
      <ShopifySection />
      <ShopifySection2 />
      <div id="shopify-section-template--20680909684979__1726240316278ea05f" className="shopify-section" />
      <ShopifySection3 />
    </div>
  );
}
