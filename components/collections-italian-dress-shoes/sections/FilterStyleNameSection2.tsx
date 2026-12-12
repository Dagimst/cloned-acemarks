import ThbFilter from "@/components/collections-italian-dress-shoes/ui/ThbFilter";

export default function FilterStyleNameSection2() {
  return (
    <collapsible-row data-index="8" className="filter-style-name">
      <details className="thb-filter w-full mb-[7px] relative" open>
        <summary className="thb-filter-title py-[5px] px-0 tracking-[.02em] relative text-[length:.875rem] font-[700] uppercase leading-[1] text-[color:#000] text-left block cursor-pointer marker:hidden">
          <span
            className={
              'before:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] before:content-[""] before:block before:absolute before:[background:var(--color-body)] before:top-0 before:w-0.5 before:left-[5px] before:h-3 before:[transform:rotate(90deg)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] after:content-[""] after:block after:absolute after:[background:var(--color-body)] after:top-[5px] after:left-0 after:w-3 after:h-0.5 absolute inline-flex w-3 h-3 mr-0 right-0 top-[50%] [transform:translateY(-50%)]'
            }
          />
          <h3>Style Name</h3>
        </summary>
        <ThbFilter />
      </details>
    </collapsible-row>
  );
}
