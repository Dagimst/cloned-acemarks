import FilterCategorySection from "@/components/collections-italian-dress-shoes/sections/FilterCategorySection";
import FilterSizeSection from "@/components/collections-italian-dress-shoes/sections/FilterSizeSection";
import FilterColorSection from "@/components/collections-italian-dress-shoes/sections/FilterColorSection";
import FilterStyleNameSection from "@/components/collections-italian-dress-shoes/sections/FilterStyleNameSection";
import GraphicIcon6 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon6";

export default function FacetFiltersFormMobileSection() {
  return (
    <form id="FacetFiltersFormMobile" className="facets__mobile_form">
      <facet-remove className="active-facets mb-2.5 block text-[length:.6875rem]">
        <a
          href="/collections/italian-dress-shoes"
          className={
            'active-facets__button-remove text-button hidden text-[length:.75rem] h-[1.0625rem] leading-[1.0625rem] mr-[15px] font-[400] tracking-[var(--button-letter-spacing,_.02em)] cursor-pointer relative ml-0 mb-3.5 after:content-[""] after:absolute after:top-[calc(100%_+_2px)] after:left-0 after:w-full after:h-[1px] after:pointer-events-none after:[background:var(--color-accent)] after:[transform-origin:left_center] after:[transform:scaleX(0)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] before:content-[""] before:absolute before:top-[calc(100%_+_2px)] before:left-0 before:w-full before:h-[1px] before:pointer-events-none before:[background:rgba(var(--color-accent-rgb),.4)]'
          }
        >
          Clear all
        </a>
      </facet-remove>
      <FilterCategorySection />
      <FilterSizeSection />
      <FilterColorSection />
      <FilterStyleNameSection />
      <div className="thb-filter-sort-count thb-filter w-full mb-[7px] relative flex items-center ml-auto">
        <div className="thb-filter-sort flex items-center justify-between w-full">
          <div className="thb-filter-title py-[5px] px-0 tracking-[.02em] relative text-[length:.875rem] font-[700] uppercase leading-[1] text-[color:#000] text-left block cursor-pointer mt-0 mr-2.5 mb-0 ml-0 min-w-[fit-content] marker:hidden">
            Sort by
          </div>
          <div className="select p-0 m-0 relative [border:0] after:right-0">
            <label htmlFor="SortByMobile" className="visually-hidden">
              Translation missing: en.products.facets.sort_bg
            </label>
            <select
              name="sort_by"
              className="facet-filters__sort pr-6 mb-0 [border:0] pl-0 text-[length:.875rem] pt-0 pb-0 h-auto"
              id="SortByMobile"
            >
              <option value="manual">Featured</option>
              <option value="most-relevant">Most relevant</option>
              <option value="best-selling">Best selling</option>
              <option value="title-ascending">Alphabetically, A-Z</option>
              <option value="title-descending">Alphabetically, Z-A</option>
              <option value="price-ascending">Price, low to high</option>
              <option value="price-descending">Price, high to low</option>
              <option value="created-ascending">Date, old to new</option>
              <option value="created-descending">Date, new to old</option>
            </select>
            <div className="select-arrow flex absolute top-[50%] right-3 mt-[-3.5px] pointer-events-none leading-[0]">
              <GraphicIcon6 />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
