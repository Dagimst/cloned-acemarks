import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/collections-italian-dress-shoes/layout/Header";
import Footer from "@/components/collections-italian-dress-shoes/layout/Footer";
import StorefrontCatalog from "@/components/storefront/StorefrontCatalog";
import ShopifySection from "@/components/collections-italian-dress-shoes/sections/ShopifySection";

export default function CollectionPage() {
  return (
    <>
      <div className="announcement-bar py-3.5 px-0 [background:var(--color-announcement-bar-bg,_var(--color-accent))] text-[color:var(--color-announcement-bar-text,_#fff)] leading-[1]">
        <AnnouncementBar />
      </div>
      <Header />
      <main className="flex-1">
        <ShopifySection />
        <StorefrontCatalog />
      </main>
      <Footer />
    </>
  );
}
