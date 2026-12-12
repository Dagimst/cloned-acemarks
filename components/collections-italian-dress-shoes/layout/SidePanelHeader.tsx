import SpinnerIcon2 from "@/components/collections-italian-dress-shoes/icons/SpinnerIcon2";
import GraphicIcon5 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon5";

export default function SidePanelHeader() {
  return (
    <div className="side-panel-header py-[17px] px-7.5 sticky top-0 left-0 z-[35] [background:var(--bg-body,_#fff)] [border-bottom:1px_solid_var(--color-border)] h-18">
      <div className="leading-[1] flex justify-between items-center h-full">
        <h4 className="body-font m-0 leading-[1] text-[length:.9375rem]! tracking-[.1em] font-[600] text-[color:var(--color-body)] uppercase not-italic [font-family:Helvetica,_Arial,_sans-serif]">
          {"Filter and sort "}
          <span className="thb-filter-count mobile-filter-count block not-italic font-[400] [font-family:Helvetica,_Arial,_sans-serif]">
            <span className="facets__label text-[length:.75rem] mt-1 block mr-3.5 tracking-[.1em] mb-0 ml-0 text-[color:#000]">
              {"51 products "}
            </span>
            <span className="loading-overlay hidden w-4.5 h-4.5 absolute top-[50%] left-0 z-[20] leading-[0] [transform:translateY(-50%)] right-0">
              <SpinnerIcon2 />
            </span>
          </span>
        </h4>
        <side-panel-close className="side-panel-close cursor-pointer">
          <GraphicIcon5 />
        </side-panel-close>
      </div>
    </div>
  );
}
