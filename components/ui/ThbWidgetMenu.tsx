export type ThbWidgetMenuProps = {
  link: string;
  title: string;
  label: string;
  link2: string;
  title2: string;
  label2: string;
  link22: string;
  title22: string;
  label22: string;
  link222: string;
  title222: string;
  label222: string;
  link2222: string;
  title2222: string;
  label2222: string;
  link22222: string;
  title22222: string;
  label22222: string;
  link222222: string;
  title222222: string;
  label222222: string;
};

export default function ThbWidgetMenu({
  link,
  title,
  label,
  link2,
  title2,
  label2,
  link22,
  title22,
  label22,
  link222,
  title222,
  label222,
  link2222,
  title2222,
  label2222,
  link22222,
  title22222,
  label22222,
  link222222,
  title222222,
  label222222,
}: ThbWidgetMenuProps) {
  return (
    <ul className="thb-widget-menu max-[768px]:pt-0! max-[768px]:pr-0! max-[768px]:pb-4! max-[768px]:pl-0! max-[768px]:text-center overflow-hidden m-0 [list-style:none] pt-0 pr-0 pb-7.5 pl-0 hidden min-[768px]:p-0 min-[768px]:block!">
      <li className="mb-[5px]">
        <a
          href={link}
          title={title}
          className="text-[length:13px] text-[color:var(--color-footer-link,_#fff)] focus:text-[color:var(--color-footer-link-hover,_#fff)] hover:text-[color:var(--color-footer-link-hover,_#fff)] max-[768px]:text-[length:14px] max-[768px]:leading-[1]"
        >
          {label}
        </a>
      </li>
      <li className="mb-[5px]">
        <a
          href={link2}
          title={title2}
          className="text-[length:13px] text-[color:var(--color-footer-link,_#fff)] focus:text-[color:var(--color-footer-link-hover,_#fff)] hover:text-[color:var(--color-footer-link-hover,_#fff)] max-[768px]:text-[length:14px] max-[768px]:leading-[1]"
        >
          {label2}
        </a>
      </li>
      <li className="mb-[5px]">
        <a
          href={link22}
          title={title22}
          className="text-[length:13px] text-[color:var(--color-footer-link,_#fff)] focus:text-[color:var(--color-footer-link-hover,_#fff)] hover:text-[color:var(--color-footer-link-hover,_#fff)] max-[768px]:text-[length:14px] max-[768px]:leading-[1]"
        >
          {label22}
        </a>
      </li>
      <li className="mb-[5px]">
        <a
          href={link222}
          title={title222}
          className="text-[length:13px] text-[color:var(--color-footer-link,_#fff)] focus:text-[color:var(--color-footer-link-hover,_#fff)] hover:text-[color:var(--color-footer-link-hover,_#fff)] max-[768px]:text-[length:14px] max-[768px]:leading-[1]"
        >
          {label222}
        </a>
      </li>
      <li className="mb-[5px]">
        <a
          href={link2222}
          title={title2222}
          className="text-[length:13px] text-[color:var(--color-footer-link,_#fff)] focus:text-[color:var(--color-footer-link-hover,_#fff)] hover:text-[color:var(--color-footer-link-hover,_#fff)] max-[768px]:text-[length:14px] max-[768px]:leading-[1]"
        >
          {label2222}
        </a>
      </li>
      <li className="mb-[5px]">
        <a
          href={link22222}
          title={title22222}
          className="text-[length:13px] text-[color:var(--color-footer-link,_#fff)] focus:text-[color:var(--color-footer-link-hover,_#fff)] hover:text-[color:var(--color-footer-link-hover,_#fff)] max-[768px]:text-[length:14px] max-[768px]:leading-[1]"
        >
          {label22222}
        </a>
      </li>
      <li className="mb-0">
        <a
          href={link222222}
          title={title222222}
          className="text-[length:13px] text-[color:var(--color-footer-link,_#fff)] focus:text-[color:var(--color-footer-link-hover,_#fff)] hover:text-[color:var(--color-footer-link-hover,_#fff)] max-[768px]:text-[length:14px] max-[768px]:leading-[1]"
        >
          {label222222}
        </a>
      </li>
    </ul>
  );
}
