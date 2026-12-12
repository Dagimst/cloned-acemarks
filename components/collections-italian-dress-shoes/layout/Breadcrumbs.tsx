export default function Breadcrumbs() {
  return (
    <nav
      className="breadcrumbs p-[15px] items-center text-[length:.75rem] overflow-x-scroll inline-flex w-full whitespace-nowrap max-w-[100vw] text-left [scrollbar-width:none] min-[768px]:py-5 min-[768px]:px-12.5 min-[768px]:overflow-x-hidden"
      role="navigation"
      aria-label="breadcrumbs"
    >
      <a href="/" title="Home" className="text-[length:14px] font-[600] leading-[1] capitalize">
        Home
      </a>
      <i className="py-0 px-2.5 opacity-[.2] inline-block">/</i>
      <a href="https://www.acemarks.com/collections" className="text-[length:14px] font-[600] leading-[1] capitalize">
        {"Men's Shoes "}
      </a>
      <i className="py-0 px-2.5 opacity-[.2] inline-block">/</i>
      <span className="breadcrumb__title text-[length:14px] font-[600] capitalize leading-[1]">
        italian dress shoes
      </span>
    </nav>
  );
}
