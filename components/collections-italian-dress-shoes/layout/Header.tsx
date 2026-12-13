import MobileMenu from "@/components/collections-italian-dress-shoes/layout/MobileMenu";
import MenuLogoSection from "@/components/collections-italian-dress-shoes/sections/MenuLogoSection";
import PointerEventsNoneIcon from "@/components/icons/PointerEventsNoneIcon";
import WlhSvgIcon from "@/components/icons/WlhSvgIcon";
import PointerEventsNoneIcon2 from "@/components/icons/PointerEventsNoneIcon2";
import SpinnerIcon from "@/components/icons/SpinnerIcon";
import PointerEventsNoneIcon3 from "@/components/icons/PointerEventsNoneIcon3";
import StorefrontCartCount from "@/components/storefront/StorefrontCartCount";

export default function Header() {
  return (
    <header
      id="header"
      className={
        'header header-sticky--active [border-bottom:1px_solid_var(--color-header-border,_var(--color-border))] relative [background:var(--color-header-bg,_#fff)] z-[30] w-full after:content-[""] after:absolute after:top-0 after:left-0 after:w-full after:bottom-0 after:z-[-1] after:opacity-[0] after:pointer-events-none after:shadow-[0_9px_38px_#0000000d,0_5px_12px_#0000001a] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)]'
      }
    >
      <div className="row expanded py-0 px-[11px] max-w-360 mr-auto ml-auto flex flex-row flex-wrap min-[768px]:py-0 min-[768px]:px-[35px]">
        <div className="small-12 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full grid items-center grid-cols-[1fr_auto_1fr] min-h-15 min-[768px]:py-0 min-[768px]:px-[15px] min-[1068px]:min-h-20 min-[1068px]:grid-cols-[auto_1fr]">
          <div className="thb-header-mobile-left inline-flex mr-auto min-[1068px]:hidden">
            <details className="mobile-toggle-wrapper inline-flex">
              <summary className="mobile-toggle flex relative w-12 h-12 ml-[-15px] items-center justify-center">
                <span className="w-4.5 h-[1.5px] [background:var(--color-header-icons,_--color-accent)] absolute rounded-[1px] top-4.5 left-[15px] [transform-origin:top_left] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]" />
                <span className="w-4.5 h-[1.5px] [background:var(--color-header-icons,_--color-accent)] absolute rounded-[1px] top-[23px] left-[15px] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]" />
                <span className="w-4.5 h-[1.5px] [background:var(--color-header-icons,_--color-accent)] absolute rounded-[1px] top-7 left-[15px] [transform-origin:top_left] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]" />
              </summary>
              <MobileMenu />
            </details>
          </div>
          <MenuLogoSection />
          <div className="thb-secondary-area ml-auto leading-[1] h-full min-w-17.5 whitespace-nowrap justify-end inline-flex min-[768px]:min-w-[135px]">
            <div className="no-js-hidden items-center hidden min-[1068px]:inline-flex" />
            <a
              className="thb-secondary-area-item thb-secondary-myaccount py-0 px-[7px] h-full items-center hidden font-[500] text-[length:calc(var(--font-navigation-scale,_1)_*_15px)] text-[color:var(--color-header-links,_--color-accent)] uppercase min-[1068px]:py-0 min-[1068px]:px-2.5 hover:text-[color:var(--color-header-links-hover,_--color-accent2)] min-[768px]:inline-flex focus:text-[color:var(--color-header-links-hover,_--color-accent2)]"
              href={"https://www.acemarks.com/customer_authentication/redirect?locale=en&region_country=US"}
              title="My Account"
            >
              <PointerEventsNoneIcon />
            </a>
            <a
              className="thb-secondary-area-item link py-0 px-[7px] h-full items-center inline-flex min-[1068px]:py-0 min-[1068px]:px-2.5"
              href="#hero-wishlist"
              arial-label="Open Wishlist"
            >
              <WlhSvgIcon />
            </a>
            <a
              className="thb-secondary-area-item thb-quick-search is-loading py-0 px-[7px] h-full items-center inline-flex relative min-[1068px]:py-0 min-[1068px]:px-2.5"
              href="/search"
              title="Search"
              aria-disabled="true"
              tabIndex={-1}
            >
              <span className="thb-quick-search__icon">
                <PointerEventsNoneIcon2 />
              </span>
              <span
                className="thb-quick-search__loader my-[-3.5px] mx-[-1.5px] absolute top-[50%] left-[50%] w-4 h-4 [transform:translate(-50%,-50%)] opacity-[0] pointer-events-none [transition:opacity_.15s_ease-in-out]"
                aria-hidden="true"
              >
                <SpinnerIcon />
              </span>
            </a>
            <a
              className="thb-secondary-area-item pt-0 pr-0 pb-0 pl-[7px] h-full items-center inline-flex min-[1068px]:pt-0 min-[1068px]:pb-0 min-[1068px]:pl-2.5"
              href="/cart"
              id="cart-drawer-toggle"
            >
              <div className="thb-secondary-item-icon relative">
                <PointerEventsNoneIcon3 />
                <span className="thb-item-count inline-flex items-center justify-center text-center text-[length:.625rem] font-[600] w-[19px] h-[19px] rounded-[50%] [background:var(--color-header-icons,_--color-accent)] text-[color:var(--color-header-bg,_#fff)] absolute -top-2 -right-3 [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]">
                  <StorefrontCartCount />
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
