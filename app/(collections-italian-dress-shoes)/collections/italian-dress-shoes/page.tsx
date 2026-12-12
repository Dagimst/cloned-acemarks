import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/collections-italian-dress-shoes/layout/Header";
import MainContentSection from "@/components/collections-italian-dress-shoes/sections/MainContentSection";
import Footer from "@/components/collections-italian-dress-shoes/layout/Footer";
import ProductDrawerSection from "@/components/collections-italian-dress-shoes/sections/ProductDrawerSection";
import SidePanelHeader3 from "@/components/collections-italian-dress-shoes/layout/SidePanelHeader3";
import GraphicIcon from "@/components/collections-italian-dress-shoes/icons/GraphicIcon";

export default function Home() {
  return (
    <>
      <a
        className="screen-reader-shortcut fixed top-[-1000em] focus:left-1.5 focus:top-[7px] focus:h-auto focus:w-auto focus:block focus:text-[length:14px] focus:font-[600] focus:pt-[15px] focus:pr-[23px] focus:pb-3.5 focus:pl-[23px] focus:bg-[color:#54cdcd] focus:text-[color:#fff] focus:z-[100000] focus:leading-[normal] focus:no-underline focus:shadow-[0_0_2px_2px_#0009]"
        href="#main-content"
      >
        Skip to content
      </a>
      <div id="wrapper" className="min-h-[100vh] flex flex-col [scroll-behavior:smooth]">
        <div
          id="shopify-section-sections--20680908144883__1762869045104434d0"
          className="shopify-section shopify-section-group-header-group"
        />
        <div
          id="shopify-section-sections--20680908144883__announcement-bar"
          className="shopify-section relative z-[52]"
        >
          <div className="announcement-bar py-3.5 px-0 [background:var(--color-announcement-bar-bg,_var(--color-accent))] text-[color:var(--color-announcement-bar-text,_#fff)] leading-[1]">
            <AnnouncementBar />
          </div>
        </div>
        <div
          id="shopify-section-sections--20680908144883__header"
          className="shopify-section header-section h-20 top-0 left-0 z-[9999] w-full max-[1025px]:h-[71px]"
        >
          <Header />
        </div>
        <MainContentSection />
        <div
          id="shopify-section-sections--20680908112115__footer"
          className="shopify-section shopify-section-group-footer-group"
        >
          <Footer />
        </div>
        <ProductDrawerSection />
        <div
          className="side-panel search-drawer fixed top-0 right-0 bottom-0 z-[999] w-[calc(100vw_-_30px)] [background:var(--bg-body,_#fff)] max-w-120 overflow-x-hidden [transform:translate(100%)] [will-change:transform] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]"
          tabIndex={-1}
          id="Search-Drawer"
        >
          <div className="side-panel-inner h-full">
            <SidePanelHeader3 />
            <div className="side-panel-content side-panel-content--has-tabs p-0 hidden relative grow shrink basis-[0%] h-[calc(100%_-_72px)]" />
            <div className="side-panel-content side-panel-content--initial py-[25px] px-7.5">
              <div className="thb-predictive-search" />
            </div>
          </div>
        </div>
        <div className="click-capture fixed top-0 left-0 w-full h-full pointer-events-none z-[52] opacity-[0] invisible [background:rgba(var(--color-overlay-rgb),.7)] [-webkit-backdrop-filter:blur(3px)] [backdrop-filter:blur(3px)] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]" />
      </div>
      <div id="shopify-block-AbzVTdmRpZlcyWitUV__6263565299450869220" className="shopify-block shopify-app-block">
        <div
          id="loop-return-coverage-data"
          data-element-to-watch-for-cart-updates=""
          data-event-system="auto-event-system"
          data-auto-refresh="false"
          data-auto-refresh-option="every-page"
        />
      </div>
      <div id="shopify-block-AS0lNMVZlSktiRm1BQ__5888675206956468567" className="shopify-block shopify-app-block">
        <div
          id="loop-onstore-data"
          data-show-onstore-bar="true"
          data-apikey="717bc7ab890f712c39213acc7ac2c3874e0c30cd"
          data-checkoutselector={'button[name="checkout"]'}
          data-replacecheckoutbutton="false"
          data-cartdetails="true"
          data-preservecart="false"
          data-label="in available credit"
          data-mobile-label="credit"
          data-valuesize="15"
          data-labelsize="10"
          data-buttonsize="10"
          data-alignment="half-left"
          data-bgcolor="#000000"
          data-textcolor="#ffffff"
          data-bumpsidecart="false"
          data-sidecartselector=".sidecart"
        />
      </div>
      <div
        id="shopify-block-AK0h3cTVsZkRtSWZvY__back-in-stock-restock-alerts-4bb73be2-b7c2-4870-949f-c528145452a3"
        className="shopify-block shopify-app-block"
      />
      <div id="shopify-block-Ac0h5SW1YV1RNSndNM__1017625530636578963" className="shopify-block shopify-app-block" />
      <div id="shopify-block-AVElYbHJnemxjbVVrN__10840395464443086010" className="shopify-block shopify-app-block" />
      <GraphicIcon />
    </>
  );
}
