import GraphicIcon3 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon3";
import GraphicIcon2 from "@/components/collections-italian-dress-shoes/icons/GraphicIcon2";

export type MobileMenuItemProps = {
  text: string;
  label: string;
  link: string;
  title: string;
  label2: string;
  link2: string;
  title2: string;
  label22: string;
  link22: string;
  title22: string;
  label222: string;
  link222: string;
  title222: string;
  label2222: string;
};

export default function MobileMenuItem({
  text,
  label,
  link,
  title,
  label2,
  link2,
  title2,
  label22,
  link22,
  title22,
  label222,
  link222,
  title222,
  label2222,
}: MobileMenuItemProps) {
  return (
    <li>
      <div className="link-container">
        <div className="inner_heading text-[length:15px] font-[700] [margin-block:10px] uppercase">
          {text}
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
              {label}
            </button>
          </li>
          <li>
            <a
              href={link}
              title={title}
              role="menuitem"
              className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
            >
              {label2}
            </a>
          </li>
          <li>
            <a
              href={link2}
              title={title2}
              role="menuitem"
              className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
            >
              {label22}
            </a>
          </li>
          <li>
            <a
              href={link22}
              title={title22}
              role="menuitem"
              className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
            >
              {label222}
            </a>
          </li>
          <li>
            <a
              href={link222}
              title={title222}
              role="menuitem"
              className="py-[5px] px-0 flex items-center min-h-[45px] text-[length:13px] tracking-[.05em] text-[color:var(--color-header-links,_--color-accent)]"
            >
              {label2222}
            </a>
          </li>
        </ul>
      </div>
    </li>
  );
}
