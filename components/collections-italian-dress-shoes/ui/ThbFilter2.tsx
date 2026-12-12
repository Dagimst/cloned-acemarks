export default function ThbFilter2() {
  return (
    <div className="thb-filter-content collapsible__content block pt-2.5">
      <ul className="gap-[5px] p-0 m-0 flex flex-wrap [list-style:none]">
        <li className="block!">
          <div className="main_color_wrap relative shadow-[1px_1px_11px_-1px_#0000008a] flex" title="Black">
            <input
              type="checkbox"
              name="filter.v.t.shopify.color-pattern"
              defaultValue="gid://shopify/TaxonomyValue/1"
              id="Filter-color-1"
              className="absolute opacity-[0] cursor-pointer h-full! w-full! mr-2.5"
            />
            <div className="wrap_color_option gap-[5px] flex">
              <span
                className="filter-color block h-7.5 w-7.5 max-[768px]:h-[25px] max-[768px]:w-[25px]"
                style={{ backgroundColor: "#000000" } as React.CSSProperties}
              />
            </div>
          </div>
        </li>
        <li className="block!">
          <div className="main_color_wrap relative shadow-[1px_1px_11px_-1px_#0000008a] flex" title="Blue">
            <input
              type="checkbox"
              name="filter.v.t.shopify.color-pattern"
              defaultValue="gid://shopify/TaxonomyValue/2"
              id="Filter-color-2"
              className="absolute opacity-[0] cursor-pointer h-full! w-full! mr-2.5"
            />
            <div className="wrap_color_option gap-[5px] flex">
              <span
                className="filter-color block h-7.5 w-7.5 max-[768px]:h-[25px] max-[768px]:w-[25px]"
                style={{ backgroundColor: "#024a9d" } as React.CSSProperties}
              />
            </div>
          </div>
        </li>
        <li className="block!">
          <div className="main_color_wrap relative shadow-[1px_1px_11px_-1px_#0000008a] flex" title="Brown">
            <input
              type="checkbox"
              name="filter.v.t.shopify.color-pattern"
              defaultValue="gid://shopify/TaxonomyValue/7"
              id="Filter-color-3"
              className="absolute opacity-[0] cursor-pointer h-full! w-full! mr-2.5"
            />
            <div className="wrap_color_option gap-[5px] flex">
              <span
                className="filter-color block h-7.5 w-7.5 max-[768px]:h-[25px] max-[768px]:w-[25px]"
                style={{ backgroundColor: "#a8643e" } as React.CSSProperties}
              />
            </div>
          </div>
        </li>
        <li className="block!">
          <div className="main_color_wrap relative shadow-[1px_1px_11px_-1px_#0000008a] flex" title="Navy">
            <input
              type="checkbox"
              name="filter.v.t.shopify.color-pattern"
              defaultValue="gid://shopify/TaxonomyValue/15"
              id="Filter-color-4"
              className="absolute opacity-[0] cursor-pointer h-full! w-full! mr-2.5"
            />
            <div className="wrap_color_option gap-[5px] flex">
              <span
                className="filter-color block h-7.5 w-7.5 max-[768px]:h-[25px] max-[768px]:w-[25px]"
                style={{ backgroundColor: "#282099" } as React.CSSProperties}
              />
            </div>
          </div>
        </li>
        <li className="block!">
          <div className="main_color_wrap relative shadow-[1px_1px_11px_-1px_#0000008a] flex" title="Silver">
            <input
              type="checkbox"
              name="filter.v.t.shopify.color-pattern"
              defaultValue="gid://shopify/TaxonomyValue/5"
              id="Filter-color-5"
              className="absolute opacity-[0] cursor-pointer h-full! w-full! mr-2.5"
            />
            <div className="wrap_color_option gap-[5px] flex">
              <span
                className="filter-color block h-7.5 w-7.5 max-[768px]:h-[25px] max-[768px]:w-[25px]"
                style={{ backgroundColor: "#7c7c7c" } as React.CSSProperties}
              />
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
}
