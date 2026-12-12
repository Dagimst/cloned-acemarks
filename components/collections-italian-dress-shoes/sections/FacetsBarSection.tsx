import FacetFiltersFormBarSection from "@/components/collections-italian-dress-shoes/sections/FacetFiltersFormBarSection";

export default function FacetsBarSection() {
  return (
    <facet-filters-form className="facets--bar block mb-[25px] text-[length:.8125rem] z-[45] min-[1068px]:gap-5 min-[1068px]:flex min-[1068px]:flex-row-reverse min-[1068px]:mb-5">
      <FacetFiltersFormBarSection />
      <facet-remove className="active-facets min-[1068px]:ml-0 min-[1068px]:mr-auto min-[1068px]:mt-0 mt-2.5 block text-[length:.6875rem]">
        <a
          href="/collections/italian-dress-shoes"
          className={
            'active-facets__button-remove text-button hidden text-[length:15px] h-[1.0625rem] leading-[1.0625rem] mr-[15px] font-[400] tracking-[var(--button-letter-spacing,_.02em)] cursor-pointer relative mt-1.5 text-[color:#959595] ml-0 mb-3.5 after:content-[""] after:absolute after:top-[calc(100%_+_2px)] after:left-0 after:w-full after:h-[1px] after:pointer-events-none after:[background:var(--color-accent)] after:[transform-origin:left_center] after:[transform:scaleX(0)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] before:content-[""] before:absolute before:top-[calc(100%_+_2px)] before:left-0 before:w-full before:h-[1px] before:pointer-events-none before:[background:rgba(var(--color-accent-rgb),.4)] max-[768px]:text-[length:14px] max-[768px]:mb-0'
          }
        >
          Clear all
        </a>
      </facet-remove>
    </facet-filters-form>
  );
}
