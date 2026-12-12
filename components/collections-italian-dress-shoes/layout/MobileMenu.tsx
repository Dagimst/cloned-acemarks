import Rotate90degIcon from "@/components/icons/Rotate90degIcon";
import GraphicIcon2 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon2";
import GraphicIcon3 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon3";
import CollectionMobileSection from "@/components/sections/CollectionMobileSection";
import Mr3Icon from "@/components/icons/Mr3Icon";
import MobileMenuItem from "@/components/collections-italian-dress-shoes/ui/MobileMenuItem";

export default function MobileMenu() {
  return (
    <nav
      id="mobile-menu"
      className="mobile-menu-drawer absolute top-full left-0 w-[100vw] [background:var(--color-header-bg,_var(--bg-body,_#fff))] h-[calc(100vh_-_calc(100%_+_var(--header-offset,_0px)))] block [border-top:1px_solid_var(--color-header-border,_var(--color-border))] overflow-x-hidden overflow-y-scroll text-left [transition:height_.8s_cubic-bezier(.4,1,.68,1)] [scrollbar-width:none]"
      role="dialog"
      tabIndex={-1}
    >
      <div className="mobile-menu-drawer--inner min-h-full relative flex flex-col">
        <div className="mobile-menu-wrapper relative">
          <ul className="mobile-menu overflow-hidden py-0 px-[15px] [list-style:none] mt-0 mr-0 mb-5 ml-0 w-full min-[768px]:py-0 min-[768px]:px-12.5">
            <li className="mobilemenu-first-menu">
              <div className="link-container">
                <div className="parent-link py-[5px] px-0 flex items-center min-h-[45px] text-[length:16px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)] w-full justify-between font-[700] uppercase">
                  Dress Shoes
                  <span>
                    <Rotate90degIcon />
                  </span>
                </div>
                <div className="top_lever_menu overflow-hidden grid grid-rows-[0fr] [transition:grid-template-rows_.5s_ease]">
                  <div className="overflow-hidden">
                    <ul className="sub-menu py-0 px-[15px] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] w-full h-full [position:unset] top-0 left-0 z-[10] [background:var(--color-header-bg,_#var_--bg-body,_#fff)] [transform:unset] ml-0 [list-style:none] visible min-[768px]:py-0 min-[768px]:px-12.5">
                      <li className="parent-link-back hidden">
                        <button className="w-full text-[length:.875rem] h-12.5 flex items-center text-[color:var(--color-header-links,_--color-accent)]">
                          <GraphicIcon2 />
                          {" Dress Shoes "}
                        </button>
                      </li>
                      <MobileMenuItem
                        text="Featured"
                        label="Featured "
                        link="/collections/italian-dress-shoes"
                        title="Shop All"
                        label2="Shop All"
                        link2="#"
                        title2="Bestsellers"
                        label22="Bestsellers"
                        link22="https://www.acemarks.com/collections/new-arrivals"
                        title22="New Arrivals"
                        label222="New Arrivals"
                        link222="https://www.acemarks.com/collections/last-chance-dress-shoes"
                        title222="Last Chance up to 70% OFF"
                        label2222="Last Chance up to 70% OFF"
                      />
                      <li>
                        <div className="link-container">
                          <div className="inner_heading text-[length:15px] font-[700] [margin-block:10px] uppercase">
                            Style
                            <span className="hidden">
                              <GraphicIcon3 />
                            </span>
                          </div>
                          <ul
                            className="sub-menu p-0 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] w-full h-full [position:unset] top-0 left-0 z-[12] [background:var(--color-header-bg,_#var_--bg-body,_#fff)] [transform:unset] ml-0 [list-style:none] visible"
                            tabIndex={-1}
                          >
                            <li className="parent-link-back hidden">
                              <button className="w-full text-[length:.875rem] h-12.5 flex items-center text-[color:var(--color-header-links,_--color-accent)]">
                                <GraphicIcon2 />
                                {"Style "}
                              </button>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/shoes-oxfords"
                                title="Oxfords"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Oxfords
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/captoe-oxford-shoes"
                                title="Captoe"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Captoe
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/wholecuts"
                                title="Wholecuts"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Wholecuts
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/wingtip-shoes"
                                title="Wingtips"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Wingtips
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/brogue-italian-leather-dress-shoe-for-men"
                                title="Brogues"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Brogues
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/derby-and-blucher-shoes"
                                title={"Derby & Blucher"}
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                {"Derby & Blucher"}
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/loafers-shoes"
                                title={"Loafers & Mocs"}
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                {"Loafers & Mocs"}
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/monkstrap-shoes"
                                title="Monkstrap"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Monkstrap
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/combat-and-chelsea-boots"
                                title="Boots"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Boots
                              </a>
                            </li>
                            <li>
                              <a
                                href="https://www.acemarks.com/collections/the-kody-travel-dress-sneaker"
                                title="Travel"
                                role="menuitem"
                                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                              >
                                Travel
                              </a>
                            </li>
                          </ul>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="mobilemenu-first-menu">
              <div className="link-container">
                <div className="parent-link py-[5px] px-0 flex items-center min-h-[45px] text-[length:16px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)] w-full justify-between font-[700] uppercase">
                  Dress Sneakers
                  <span>
                    <Rotate90degIcon />
                  </span>
                </div>
                <div className="top_lever_menu overflow-hidden grid grid-rows-[0fr] [transition:grid-template-rows_.5s_ease]">
                  <div className="overflow-hidden">
                    <ul className="sub-menu py-0 px-[15px] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] w-full h-full [position:unset] top-0 left-0 z-[10] [background:var(--color-header-bg,_#var_--bg-body,_#fff)] [transform:unset] ml-0 [list-style:none] visible min-[768px]:py-0 min-[768px]:px-12.5">
                      <li className="parent-link-back hidden">
                        <button className="w-full text-[length:.875rem] h-12.5 flex items-center text-[color:var(--color-header-links,_--color-accent)]">
                          <GraphicIcon2 />
                          {" Dress Sneakers "}
                        </button>
                      </li>
                      <MobileMenuItem
                        text="Featured"
                        label="Featured "
                        link="https://www.acemarks.com/collections/dress-sneakers"
                        title="Shop All"
                        label2="Shop All"
                        link2="https://www.acemarks.com/collections/dress-sneakers-betsellers"
                        title2="Bestsellers"
                        label22="Bestsellers"
                        link22="https://www.acemarks.com/collections/dress-sneakers-new-arrivals"
                        title22="New Arrivals"
                        label222="New Arrivals"
                        link222="https://www.acemarks.com/collections/dress-sneakers-last-call"
                        title222="Last Chance up to 70% OFF"
                        label2222="Last Chance up to 70% OFF"
                      />
                      <MobileMenuItem
                        text="Style"
                        label="Style "
                        link="https://www.acemarks.com/collections/dress-sneakers-low-top"
                        title="Low Top"
                        label2="Low Top"
                        link2="https://www.acemarks.com/collections/dress-sneakers-high-top"
                        title2="High Top"
                        label22="High Top"
                        link22="https://www.acemarks.com/collections/slip-on-sneakers"
                        title22="Slip On"
                        label222="Slip On"
                        link222="https://www.acemarks.com/collections/travel-shoes"
                        title222="Travel "
                        label2222="Travel "
                      />
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="mobilemenu-first-menu">
              <div className="link-container">
                <div className="parent-link py-[5px] px-0 flex items-center min-h-[45px] text-[length:16px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)] w-full justify-between font-[700] uppercase">
                  Accessories
                  <span>
                    <Rotate90degIcon />
                  </span>
                </div>
                <div className="top_lever_menu overflow-hidden grid grid-rows-[0fr] [transition:grid-template-rows_.5s_ease]">
                  <div className="overflow-hidden">
                    <ul className="sub-menu py-0 px-[15px] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] w-full h-full [position:unset] top-0 left-0 z-[10] [background:var(--color-header-bg,_#var_--bg-body,_#fff)] [transform:unset] ml-0 [list-style:none] visible min-[768px]:py-0 min-[768px]:px-12.5">
                      <li className="parent-link-back hidden">
                        <button className="w-full text-[length:.875rem] h-12.5 flex items-center text-[color:var(--color-header-links,_--color-accent)]">
                          <GraphicIcon2 />
                          {" Accessories "}
                        </button>
                      </li>
                      <li>
                        <a
                          href="https://www.acemarks.com/collections/belts"
                          title="Belts"
                          className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                        >
                          Belts
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.acemarks.com/collections/shoe-care"
                          title="Shoe Care"
                          className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
                        >
                          Shoe Care
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li className="mobilemenu-first-menu">
              <a
                href="https://www.acemarks.com/pages/about-us"
                title="About Us"
                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:16px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)] w-full justify-between font-[700] uppercase"
              >
                About Us
              </a>
            </li>
            <li className="mobilemenu-first-menu">
              <a
                href="https://www.acemarks.com/collections/last-chance"
                title="Last Chance"
                className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:16px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)] w-full justify-between font-[700] uppercase"
              >
                Last Chance
              </a>
            </li>
          </ul>
        </div>
        <CollectionMobileSection />
        <div className="thb-mobile-menu-footer p-[15px] mt-auto sticky bottom-0 left-0 [background:var(--color-header-bg,_var(--bg-body,_#fff))] z-[99] min-[768px]:py-7.5 min-[768px]:px-12.5">
          <a
            className="thb-mobile-account-link flex items-center text-[length:.875rem] text-[color:var(--color-header-links,_--color-accent)] mb-[15px]"
            href={"https://www.acemarks.com/customer_authentication/redirect?locale=en&region_country=US"}
            title={"Login\n"}
          >
            <Mr3Icon />
            {" Login "}
          </a>
          <a
            href="https://www.acemarks.com/pages/contact"
            className="thb-mobile-account-link flex items-center text-[length:.875rem] text-[color:var(--color-header-links,_--color-accent)] mb-[15px]"
          >
            Contact Us
          </a>
          <div className="no-js-hidden" />
        </div>
      </div>
    </nav>
  );
}
