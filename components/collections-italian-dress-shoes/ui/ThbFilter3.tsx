export default function ThbFilter3() {
  return (
    <div className="thb-filter-content collapsible__content block pt-2.5">
      <ul className="p-0 m-0 [list-style:none]">
        <li className="gap-[5px] flex items-center mb-2.5">
          <div className="input-wrapper relative w-[max-content]">
            <input
              type="checkbox"
              name="filter.p.product_type"
              defaultValue="Boot"
              id="Filter-category-1"
              className="w-full! h-full! absolute opacity-[0] cursor-pointer mr-2.5"
            />
            <img
              src="/filter-category/filter-category-1.jpg"
              alt="Side view of Corey apron front Chelsea boot in black antique showcasing elastic side panels on a white background"
              width="60"
              height="68"
              loading="lazy"
              className="h-15 w-15 object-contain [background:#f1f0ec]"
              fetchPriority="auto"
              {...{ img_id: "35041493680371" }}
            />
          </div>
          <label htmlFor="Filter-category-1" className="cursor-pointer text-[length:.875rem]">
            Boot
          </label>
        </li>
        <li className="gap-[5px] flex items-center mb-2.5">
          <div className="input-wrapper relative w-[max-content]">
            <input
              type="checkbox"
              name="filter.p.product_type"
              defaultValue="Casual Shoe"
              id="Filter-category-2"
              className="w-full! h-full! absolute opacity-[0] cursor-pointer mr-2.5"
            />
            <img
              src="/filter-category/filter-category-2.jpg"
              alt="Side view of Misto slip-on sneaker in cognac leather showcasing a low profile and white sole"
              width="60"
              height="68"
              loading="lazy"
              className="h-15 w-15 object-contain [background:#f1f0ec]"
              fetchPriority="auto"
              {...{ img_id: "34604941476083" }}
            />
          </div>
          <label htmlFor="Filter-category-2" className="cursor-pointer text-[length:.875rem]">
            Casual Shoe
          </label>
        </li>
        <li className="gap-[5px] flex items-center mb-2.5">
          <div className="input-wrapper relative w-[max-content]">
            <input
              type="checkbox"
              name="filter.p.product_type"
              defaultValue="Dress Shoe"
              id="Filter-category-3"
              className="w-full! h-full! absolute opacity-[0] cursor-pointer mr-2.5"
            />
            <img
              src="/filter-category/simon-w-bit-loafer-in.jpg"
              alt="Simon w/Bit Loafer in Black Leather - Ace Marks"
              width="60"
              height="68"
              loading="lazy"
              className="h-15 w-15 object-contain [background:#f1f0ec]"
              fetchPriority="auto"
              {...{ img_id: "35625541042419" }}
            />
          </div>
          <label htmlFor="Filter-category-3" className="cursor-pointer text-[length:.875rem]">
            Dress Shoe
          </label>
        </li>
      </ul>
    </div>
  );
}
