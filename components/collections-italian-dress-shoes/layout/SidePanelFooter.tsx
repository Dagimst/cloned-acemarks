export default function SidePanelFooter() {
  return (
    <div className="side-panel-footer p-5 [border-top:1px_solid_var(--color-border)] grid grid-cols-[1fr_1fr] [grid-gap:7px]">
      <div className="flex items-center justify-center">
        <a
          className={
            'mobile-filters-clear text-button inline-flex text-[length:.75rem] h-[1.0625rem] leading-[1.0625rem] mr-[15px] font-[400] tracking-[.1em] cursor-pointer relative uppercase after:content-[""] after:block after:absolute after:top-[calc(100%_+_2px)] after:left-0 after:w-full after:h-[1px] after:pointer-events-none after:[background:var(--color-accent)] after:[transform-origin:left_center] after:[transform:scaleX(0)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] before:content-[""] before:block before:absolute before:top-[calc(100%_+_2px)] before:left-0 before:w-full before:h-[1px] before:pointer-events-none before:[background:rgba(var(--color-accent-rgb),.4)]'
          }
          href="/collections/italian-dress-shoes"
        >
          Clear
        </a>
      </div>
      <button className="button mobile-filters-apply">
        <span>Apply</span>
      </button>
    </div>
  );
}
