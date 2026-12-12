import SidePanelHeader2 from "@/components/collections-italian-dress-shoes/layout/SidePanelHeader2";

export default function ProductDrawerSection() {
  return (
    <div
      className="side-panel product-drawer overflow-visible fixed top-0 right-0 bottom-0 z-[10000] w-[calc(100vw_-_30px)] [background:var(--bg-body,_#fff)] max-w-120 [transform:translate(100%)] [will-change:transform] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]"
      id="Product-Drawer"
      tabIndex={-1}
    >
      <div className="side-panel-inner relative h-full z-[5]">
        <SidePanelHeader2 />
        <div
          className="side-panel-content pt-0 pr-7.5 pb-[25px] pl-7.5 h-[calc(100%_-_72px)] [background:var(--bg-body,_#fff)] overflow-y-scroll min-[1068px]:py-[25px] min-[1068px]:px-7.5 max-[768px]:pt-0 max-[768px]:pr-5 max-[768px]:pb-[25px] max-[768px]:pl-5"
          id="Product-Drawer-Content"
        />
      </div>
    </div>
  );
}
