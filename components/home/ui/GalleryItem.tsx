export type GalleryItemProps = {
  link: string;
  title: string;
  description: string;
  link2: string;
  label: string;
  text: string;
};

export default function GalleryItem({ link, title, description, link2, label, text }: GalleryItemProps) {
  return (
    <div className="gallery__item-content p-7.5 absolute top-0 left-0 w-full h-full z-[20] text-[color:#fff] flex justify-center items-center min-[1068px]:p-[45px] min-[1440px]:p-15">
      <div className="min-[768px]:max-w-[90%]">
        <a href={link} target="_blank" className="text-[color:#fff]">
          <h4 className="h2 [font-family:Montserrat,_sans-serif] not-italic font-[300] text-[color:inherit] [text-rendering:optimizeLegibility] text-[length:calc(var(--font-heading-scale)_*_28px)] leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_36px))] mt-0 mb-2 tracking-[var(--font-heading-letter-spacing,_normal)] min-[768px]:text-[length:calc(var(--font-heading-scale)_*_36px)] min-[768px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_44px))] min-[1068px]:text-[length:calc(var(--font-heading-scale)_*_40px)] min-[1068px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_48px))]">
            {title}
          </h4>
          <p className="mb-7.5">{description}</p>
        </a>
        <a className="button white mb-0 text-[color:#fff]" href={link2} aria-label={label}>
          <span>{text}</span>
        </a>
      </div>
    </div>
  );
}
