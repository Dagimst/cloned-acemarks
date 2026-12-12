import AbsoluteIcon from "@/components/icons/AbsoluteIcon";

export default function ThbFullMenu() {
  return (
    <ul className="thb-full-menu p-0 m-0 [list-style:none] text-center text-[length:.9375rem]" role="menubar">
      <li
        role="menuitem"
        className="menu-item-has-children menu-item-has-megamenu py-0 px-[15px] inline-flex items-center static z-[1] hover:z-[2] hover:before:content-[attr(data-item-title)] hover:before:absolute hover:before:h-full hover:before:top-0 hover:before:-ml-7.5 hover:before:pl-7.5 hover:before:pr-7.5 hover:before:opacity-[0]"
        data-item-title="All Shoes"
      >
        <a
          href="/collections/italian-dress-shoes"
          title="All Shoes"
          className={
            'my-2.5 mx-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase font-[500] pr-[15px] after:content-[""] after:block after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
          }
        >
          {"All Shoes "}
          <AbsoluteIcon />
        </a>
        <div
          className="sub-menu p-0 m-0 left-0 right-0 [border-top:1px_solid_var(--color-header-border,_var(--color-border))] shadow-[0_10px_15px_#0000001a] absolute top-full text-[length:calc(var(--font-navigation-scale,_1)_*_14px)] leading-[1.1] [background:var(--color-header-bg,_#fff)] [list-style:none] text-left whitespace-nowrap min-w-47.5 opacity-[0] invisible flex [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]"
          tabIndex={-1}
        >
          <ul
            className="mega-menu-columns p-12.5 m-0 leading-[inherit] grid [grid-auto-columns:minmax(0,1fr)] [grid-auto-flow:column] [grid-column-gap:20px] [list-style:none] [white-space:initial] grow shrink basis-[0%] min-[1200px]:[grid-column-gap:30px]"
            tabIndex={-1}
          >
            <li className=" active" role="none">
              <a
                href="/collections/italian-dress-shoes"
                title="Shoes"
                className={
                  'mega-menu-columns__heading py-[5px] px-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_12px)] uppercase inline-block font-[600] tracking-[.1em] mb-2.5 after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                }
                role="menuitem"
              >
                Shoes
              </a>
              <ul role="menu" className="p-0 m-0 leading-[inherit] [list-style:none]">
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/quick-ship"
                    title="QUICK SHIP"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    QUICK SHIP
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/new-arrivals"
                    title="New Arrivals"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    New Arrivals
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/shoes-oxfords"
                    title="Oxfords"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Oxfords
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/derby-and-blucher-shoes"
                    title={"Derby & Blucher"}
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    {"Derby & Blucher"}
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/loafers-shoes"
                    title={"Loafers & Mocs"}
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    {"Loafers & Mocs"}
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/monkstrap-shoes"
                    title="Monkstrap"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Monkstrap
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/combat-and-chelsea-boots"
                    title="Boots"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Boots
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/dress-sneakers"
                    title="Sneakers"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Sneakers
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/pages/travel-shoes"
                    title="Travel Footwear"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Travel Footwear
                  </a>
                </li>
              </ul>
            </li>
            <li className=" active" role="none">
              <a
                href="/collections/italian-dress-shoes"
                title="All Shoes"
                className={
                  'mega-menu-columns__heading py-[5px] px-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_12px)] uppercase inline-block font-[600] tracking-[.1em] mb-2.5 after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                }
                role="menuitem"
              >
                All Shoes
              </a>
              <ul role="menu" className="p-0 m-0 leading-[inherit] [list-style:none]">
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/captoe-oxford-shoes"
                    title="Captoe"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Captoe
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/wholecuts"
                    title="Wholecuts"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Wholecuts
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/wingtip-shoes"
                    title="Wingtips"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Wingtips
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/brogue-italian-leather-dress-shoe-for-men"
                    title="Brogues"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Brogues
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/italian-chelsea-boots"
                    title="Chelsea Boots"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Chelsea Boots
                  </a>
                </li>
              </ul>
            </li>
            <li className="" role="none">
              <a
                href="https://www.acemarks.com/collections/accessories"
                title="Accessories"
                className={
                  'mega-menu-columns__heading py-[5px] px-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_12px)] uppercase inline-block font-[600] tracking-[.1em] mb-2.5 after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                }
                role="menuitem"
              >
                Accessories
              </a>
              <ul role="menu" className="p-0 m-0 leading-[inherit] [list-style:none]">
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/accessories"
                    title="All Accessories"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    All Accessories
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/belts"
                    title="Belts"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Belts
                  </a>
                </li>
                <li className="" role="none">
                  <a
                    href="https://www.acemarks.com/collections/shoe-care"
                    title="Shoe Care"
                    role="menuitem"
                    className={
                      'text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase inline-block pt-[5px] pb-[5px] after:content-[""] after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
                    }
                  >
                    Shoe Care
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </li>
      <li role="menuitem" className="py-0 px-[15px] inline-flex items-center">
        <a
          href="https://www.acemarks.com/collections/dress-sneakers"
          title="Dress Sneakers"
          className={
            'my-2.5 mx-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase font-[500] after:content-[""] after:block after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
          }
        >
          Dress Sneakers
        </a>
      </li>
      <li role="menuitem" className="py-0 px-[15px] inline-flex items-center">
        <a
          href="https://www.acemarks.com/collections/loafers-shoes"
          title="Loafers"
          className={
            'my-2.5 mx-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase font-[500] after:content-[""] after:block after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
          }
        >
          Loafers
        </a>
      </li>
      <li role="menuitem" className="py-0 px-[15px] inline-flex items-center">
        <a
          href="https://www.acemarks.com/collections/shoes-oxfords"
          title="Oxfords"
          className={
            'my-2.5 mx-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase font-[500] after:content-[""] after:block after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
          }
        >
          Oxfords
        </a>
      </li>
      <li role="menuitem" className="py-0 px-[15px] inline-flex items-center">
        <a
          href="https://www.acemarks.com/collections/quick-ship"
          title="QUICK SHIP"
          className={
            'my-2.5 mx-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase font-[500] after:content-[""] after:block after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
          }
        >
          QUICK SHIP
        </a>
      </li>
      <li role="menuitem" className="py-0 px-[15px] inline-flex items-center">
        <a
          href="https://www.acemarks.com/collections/last-chance"
          title="Last Chance"
          className={
            'my-2.5 mx-0 text-[color:var(--color-header-links,_--color-accent)] relative text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] uppercase font-[500] after:content-[""] after:block after:absolute after:top-full after:left-0 after:w-full after:[will-change:transform] after:h-[1px] after:[transform:scaleX(0)] after:[transform-origin:left_center] after:[background:var(--color-header-links-hover,_--color-accent)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] hover:text-[color:var(--color-header-links-hover,_--color-accent2)] focus:text-[color:var(--color-header-links-hover,_--color-accent2)] hover:after:[transform:scale(1)] focus:after:[transform:scale(1)]'
          }
        >
          Last Chance
        </a>
      </li>
    </ul>
  );
}
