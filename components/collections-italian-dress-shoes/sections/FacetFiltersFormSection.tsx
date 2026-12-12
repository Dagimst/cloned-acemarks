import FilterCategorySection2 from "@/components/collections-italian-dress-shoes/sections/FilterCategorySection2";
import FilterSizeSection2 from "@/components/collections-italian-dress-shoes/sections/FilterSizeSection2";
import FilterColorSection2 from "@/components/collections-italian-dress-shoes/sections/FilterColorSection2";
import FilterStyleNameSection2 from "@/components/collections-italian-dress-shoes/sections/FilterStyleNameSection2";

export default function FacetFiltersFormSection() {
  return (
    <form id="FacetFiltersForm" className="facets__form sticky top-[-20%] left-0">
      <div className="facets__wrapper">
        <FilterCategorySection2 />
        <FilterSizeSection2 />
        <FilterColorSection2 />
        <FilterStyleNameSection2 />
      </div>
    </form>
  );
}
