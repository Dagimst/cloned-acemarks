import GraphicIcon5 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon5";

export default function SidePanelHeader2() {
  return (
    <div className="side-panel-header py-[17px] px-7.5 sticky top-0 left-0 z-[35] [background:var(--bg-body,_#fff)] [border-bottom:1px_solid_var(--color-border)] h-18">
      <div className="leading-[1] flex justify-between items-center h-full">
        <h4 className="m-0 leading-[1] text-[length:.9375rem]! tracking-[.1em] font-[600] text-[color:var(--color-body)] uppercase">
          Select options
        </h4>
        <side-panel-close className="side-panel-close cursor-pointer">
          <GraphicIcon5 />
        </side-panel-close>
      </div>
    </div>
  );
}
