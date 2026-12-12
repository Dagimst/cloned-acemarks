import W35Icon from "@/components/collections-italian-dress-shoes/icons/W35Icon";
import SpinnerIcon2 from "@/components/collections-italian-dress-shoes/icons/SpinnerIcon2";
import GraphicIcon6 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon6";

export default function FacetFiltersFormBarSection() {
  return (
    <form id="FacetFiltersForm-bar" className="facets__form grid [grid-gap:20px] grid-cols-[auto_1fr] items-start">
      <div>
        <a
          href="#SideFilters"
          className="facets-toggle inline-flex items-center font-[600] text-[length:.75rem] uppercase mr-7.5 tracking-[.1em] text-[color:var(--color-body)] min-[1068px]:hidden"
          id="Facets-Toggle"
        >
          <W35Icon />
          {" Filter and sort"}
        </a>
      </div>
      <div className="thb-filter-sort-count text-right ml-auto flex items-center whitespace-nowrap">
        <div className="thb-filter-count" id="ProductCount">
          <span className="facets__label text-[length:.75rem] mt-2.5 mr-3.5 mb-0 ml-0 tracking-[.1em] text-[color:#000]">
            {"51 products "}
          </span>
          <span className="loading-overlay hidden w-4.5 h-4.5 absolute top-[50%] left-auto z-[20] leading-[0] [transform:translate3d(-50%,-50%,0)] right-0">
            <SpinnerIcon2 />
          </span>
        </div>
        <div className="thb-filter-sort mr-0">
          <div className="select m-0 relative hidden min-[1068px]:block">
            <label htmlFor="SortByBar" className="">
              Sort By
            </label>
            <select
              name="sort_by"
              className="facet-filters__sort resize-select overflow-hidden w-25 [text-overflow:ellipsis] [transition-property:color] pr-6 mb-0 font-[600] text-[length:.75rem] leading-[1rem] tracking-[.1em] uppercase [border:0] h-auto pl-0 pt-0 pb-0"
              id="SortByBar"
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
            <div className="select-arrow flex absolute top-[50%] right-0 mt-[-3.5px] pointer-events-none leading-[0]">
              <GraphicIcon6 />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
