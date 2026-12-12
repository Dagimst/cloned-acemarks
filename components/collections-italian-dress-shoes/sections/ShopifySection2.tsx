import SidePanelHeader from "@/components/collections-italian-dress-shoes/layout/SidePanelHeader";
import FacetFiltersFormMobileSection from "@/components/collections-italian-dress-shoes/sections/FacetFiltersFormMobileSection";
import SidePanelFooter from "@/components/collections-italian-dress-shoes/layout/SidePanelFooter";
import Sidebar from "@/components/collections-italian-dress-shoes/layout/Sidebar";

export default function ShopifySection2() {
  return (
    <div id="shopify-section-template--20680909684979__product-grid" className="shopify-section">
      <facetfiltersformmobile>
        <div
          className="side-panel facet-drawer overflow-hidden fixed top-0 right-auto bottom-0 z-[999] w-[calc(100vw_-_30px)] [background:var(--bg-body,_#fff)] max-w-120 [transform:translate(-100%)] [will-change:transform] left-0 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]"
          id="Facet-Drawer"
        >
          <div className="side-panel-inner grid grid-rows-[auto_1fr_auto] h-full">
            <SidePanelHeader />
            <div className="side-panel-content pt-[5px] pr-7.5 pb-[25px] pl-7.5 overflow-y-auto min-h-0 [overscroll-behavior:contain]">
              <facet-filters-form className="facets">
                <FacetFiltersFormMobileSection />
              </facet-filters-form>
            </div>
            <SidePanelFooter />
          </div>
        </div>
      </facetfiltersformmobile>
      <div className="new-collection-section row py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
        <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
          <div className="collection-container mb-[var(--section-spacing-mobile,_0)] min-[768px]:mb-[var(--section-spacing-desktop,_0)]">
            <div id="ProductGridContainer">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
