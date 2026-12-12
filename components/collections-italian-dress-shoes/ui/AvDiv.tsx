export default function AvDiv() {
  return (
    <div className="av_div flex-wrap flex justify-center items-center">
      <summary className="sub-thb-filter-title w-full table text-center">
        <span />
        {"Availability "}
      </summary>
      <div className="thb-filter-availability flex flex-col-reverse w-[max-content]">
        <input
          type="checkbox"
          name="filter.v.m.custom.inventory_status"
          defaultValue="In stock"
          className={
            'thb-filter-switch [-webkit-appearance:none] [appearance:none] w-12 h-6 rounded-[12px] [border:0] [background:var(--color-border)] relative cursor-pointer [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] after:content-[""] after:block after:w-4 after:h-4 after:absolute after:top-1 after:left-1 after:rounded-[8px] after:[background:#fff] after:shadow-[0_2px_10px_#00000026] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] checked:[background:var(--color-accent)] checked:after:[transform:translate(24px)]'
          }
          id="Filter-inventory-status-1"
        />
        <label htmlFor="Filter-inventory-status-1">In stock</label>
      </div>
      <div className="thb-filter-availability flex flex-col-reverse w-[max-content]" />
      <div className="thb-filter-availability flex flex-col-reverse w-[max-content]">
        <input
          type="checkbox"
          name="filter.v.m.custom.inventory_status"
          defaultValue="Preorder"
          className={
            'thb-filter-switch [-webkit-appearance:none] [appearance:none] w-12 h-6 rounded-[12px] [border:0] [background:var(--color-border)] relative cursor-pointer [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] after:content-[""] after:block after:w-4 after:h-4 after:absolute after:top-1 after:left-1 after:rounded-[8px] after:[background:#fff] after:shadow-[0_2px_10px_#00000026] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] checked:[background:var(--color-accent)] checked:after:[transform:translate(24px)]'
          }
          id="Filter-inventory-status-3"
        />
        <label htmlFor="Filter-inventory-status-3">Preorder</label>
      </div>
    </div>
  );
}
