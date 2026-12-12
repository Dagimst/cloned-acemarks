export default function FilterSizeItem2() {
  return (
    <ul className="p-0 [list-style:none] mt-0 mr-0 mb-2.5 ml-0 flex flex-wrap justify-start gap-y-0 gap-x-1">
      <li className="overflow-hidden relative mb-1 h-10">
        <input
          type="checkbox"
          name="filter.v.option.width"
          defaultValue="D"
          id="Filter-width-1"
          className="mr-2.5 w-full h-full absolute cursor-pointer opacity-[0]"
        />
        <label
          htmlFor="Filter-width-1"
          className="py-0 px-5 max-w-[max-content] [background:#f8f8f8] h-full block text-center leading-[40px] cursor-pointer min-w-17.5 text-[length:.875rem]"
        >
          D
        </label>
      </li>
      <li className="overflow-hidden relative mb-1 h-10">
        <input
          type="checkbox"
          name="filter.v.option.width"
          defaultValue="D (Medium)"
          id="Filter-width-2"
          className="mr-2.5 w-full h-full absolute cursor-pointer opacity-[0]"
        />
        <label
          htmlFor="Filter-width-2"
          className="py-0 px-5 max-w-[max-content] [background:#f8f8f8] h-full block text-center leading-[40px] cursor-pointer min-w-17.5 text-[length:.875rem]"
        >
          D (Medium)
        </label>
      </li>
      <li className="overflow-hidden relative mb-1 h-10">
        <input
          type="checkbox"
          name="filter.v.option.width"
          defaultValue="E"
          id="Filter-width-3"
          className="mr-2.5 w-full h-full absolute cursor-pointer opacity-[0]"
        />
        <label
          htmlFor="Filter-width-3"
          className="py-0 px-5 max-w-[max-content] [background:#f8f8f8] h-full block text-center leading-[40px] cursor-pointer min-w-17.5 text-[length:.875rem]"
        >
          E
        </label>
      </li>
      <li className="overflow-hidden relative mb-1 h-10">
        <input
          type="checkbox"
          name="filter.v.option.width"
          defaultValue="E (Wide)"
          id="Filter-width-4"
          className="mr-2.5 w-full h-full absolute cursor-pointer opacity-[0]"
        />
        <label
          htmlFor="Filter-width-4"
          className="py-0 px-5 max-w-[max-content] [background:#f8f8f8] h-full block text-center leading-[40px] cursor-pointer min-w-17.5 text-[length:.875rem]"
        >
          E (Wide)
        </label>
      </li>
    </ul>
  );
}
