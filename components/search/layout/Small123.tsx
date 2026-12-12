import ThbWidgetMenu from "@/components/ui/ThbWidgetMenu";

export default function Small123() {
  return (
    <div className="small-12 medium-4 large-2 columns py-0 px-1 grow-0 shrink-0 basis-full min-w-0 max-w-full min-[768px]:py-0 min-[768px]:px-[15px]">
      <div className="widget mb-10 max-[768px]:mb-0! max-[768px]:[border-top:1px_solid_var(--color-footer-border)]">
        <button
          className="thb-widget-title collapsible py-[25px] px-0 m-0 text-[color:var(--color-footer-link,_#fff)] flex items-center justify-between leading-[1] text-[length:1.25rem] tracking-[.05em] font-[600] w-full [font-family:Cardo] max-[768px]:py-4! max-[768px]:px-0! max-[768px]:relative max-[768px]:text-center max-[768px]:justify-center! max-[768px]:text-[length:14px]! min-[768px]:p-0 min-[768px]:text-[length:14px] min-[768px]:tracking-[.1em] min-[768px]:mb-5"
          tabIndex={0}
        >
          {"RESOURCES "}
          <span
            className={
              'before:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] before:content-[""] before:block before:absolute before:top-[3px] before:left-[8.5px] before:[background:var(--color-footer-link,_#fff)] before:w-[1px] before:h-3 before:[transform:scale(1)] max-[768px]:absolute! max-[768px]:right-3.5 max-[768px]:top-[15px] min-[768px]:hidden w-[19px] h-[19px] block relative after:content-[""] after:block after:absolute after:top-[9px] after:left-[3px] after:[background:var(--color-footer-link,_#fff)] after:w-3 after:h-[1px]'
            }
          />
        </button>
        <ThbWidgetMenu
          link="https://www.acemarks.com/blogs/magazine"
          title="Blog"
          label="Blog"
          link2="https://www.acemarks.com/pages/about-us"
          title2="About us"
          label2="About us"
          link22="https://www.acemarks.com/pages/about-us"
          title22="Our Factory"
          label22="Our Factory"
          link222="https://www.acemarks.com/pages/buy-back"
          title222="Our Cause"
          label222="Our Cause"
          link2222="https://www.acemarks.com/pages/brand-ambassador"
          title2222="Brand Ambassador"
          label2222="Brand Ambassador"
          link22222="https://www.acemarks.com/policies/terms-of-service"
          title22222={"Terms & Conditions"}
          label22222={"Terms & Conditions"}
          link222222="https://www.acemarks.com/policies/privacy-policy"
          title222222="Privacy Policy"
          label222222="Privacy Policy"
        />
      </div>
    </div>
  );
}
