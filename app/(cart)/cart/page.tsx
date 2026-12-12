import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/cart/layout/Header";
import Footer from "@/components/cart/layout/Footer";
import StorefrontBag from "@/components/storefront/StorefrontBag";

export default function CartPage() {
  return (
    <>
      <div className="announcement-bar py-3.5 px-0 [background:var(--color-announcement-bar-bg,_var(--color-accent))] text-[color:var(--color-announcement-bar-text,_#fff)] leading-[1]">
        <AnnouncementBar />
      </div>
      <Header />
      <main className="flex-1">
        <StorefrontBag />
      </main>
      <Footer />
    </>
  );
}
