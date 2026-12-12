import ThbFullMenu from "@/components/collections-italian-dress-shoes/layout/ThbFullMenu";

export default function MenuLogoSection() {
  return (
    <div className="menu-logo-container flex items-center">
      <a
        className="logolink my-5 mx-auto relative text-center shrink-0 inline-flex min-[1068px]:ml-0 min-[1068px]:text-left"
        href="/"
      >
        <img
          src="/menu-logo/website-icon-logo.png"
          className="logoimg w-auto h-[var(--logo-height-mobile,_30px)] object-contain object-[left] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)] min-[768px]:h-[var(--logo-height,_30px)]"
          alt="Ace Marks"
          width="584"
          height="312"
          loading="eager"
        />
        <img
          src="/menu-logo/website-icon-logo.png"
          className="logoimg absolute top-0 left-0 w-full h-full object-contain opacity-[0] object-[left] [transition:all_.25s_cubic-bezier(.104,.204,.492,1)]"
          alt="Ace Marks"
          width="584"
          height="312"
          loading="eager"
        />
      </a>
      <full-menu className="full-menu ml-[25px] hidden mt-0 mr-auto mb-0 max-w-full min-[1068px]:inline-flex">
        <ThbFullMenu />
      </full-menu>
    </div>
  );
}
