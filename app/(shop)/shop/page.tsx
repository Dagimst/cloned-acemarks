import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/home/layout/Header";
import Footer from "@/components/home/layout/Footer";
import StorefrontCatalog from "@/components/storefront/StorefrontCatalog";

export default function ShopPage() {
  return (
    <div id="wrapper" className="min-h-[100vh] flex flex-col [scroll-behavior:smooth]">
      <div className="announcement-bar py-3.5 px-0 [background:var(--color-announcement-bar-bg,_var(--color-accent))] text-[color:var(--color-announcement-bar-text,_#fff)] leading-[1]">
        <AnnouncementBar />
      </div>
      <Header />
      <main className="flex-1">
        <StorefrontCatalog />
      </main>
      <Footer />
    </div>
  );
}
