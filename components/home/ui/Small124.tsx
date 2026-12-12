export type Small124Props = {
  link: string;
  title: string;
  image: string;
  imageAlt: string;
  imageSrcSet: string;
  link2: string;
  title2: string;
  label: string;
};

export default function Small124({ link, title, image, imageAlt, imageSrcSet, link2, title2, label }: Small124Props) {
  return (
    <div className="small-12 grow-0 shrink-0 basis-auto max-w-full w-[calc(100%_/_var(--var-collection-list-columns)_-_26.3px)] max-[768px]:w-auto max-[768px]:grow-0 max-[768px]:shrink-0 max-[768px]:basis-auto">
      <div className="collection-card w-full relative">
        <div
          className={
            'collection-card__image overflow-hidden relative h-0 z-[5] pb-full mb-[15px] rounded-[0px] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-full after:z-[11] after:pointer-events-none after:[background:rgba(var(--overlay-color-rgb),var(--overlay-opacity))]'
          }
          style={{ "--var-media-aspect-ratio": "100%" } as React.CSSProperties}
        >
          <a href={link} className="hyfg collection-card__link block" title={title}>
            <img
              src={image}
              alt={imageAlt}
              width="2000"
              height="2250"
              loading="lazy"
              className="[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] block [will-change:scale] absolute top-0 left-0 w-full h-full object-cover"
              fetchPriority="auto"
              srcSet={imageSrcSet}
              sizes="320x320,640x640,960x960,1280x1280"
            />
          </a>
        </div>
        <div className="collection-card__content [word-break:break-word] text-center">
          <h2 className="mb-0">
            <a
              href={link2}
              className={
                'collection-card__link text-button m-0 inline-block text-[length:.9375rem] h-auto leading-[1.0625rem] font-[400] tracking-[var(--button-letter-spacing,_.02em)] cursor-pointer relative uppercase after:content-[""] after:absolute after:top-[calc(100%_+_2px)] after:left-0 after:w-full after:pointer-events-none after:[background:var(--color-accent)] after:[transform-origin:left_center] after:[transform:scaleX(0)] after:[transition:all_.25s_cubic-bezier(.104,.204,.492,1)] before:content-[""] before:absolute before:top-[calc(100%_+_2px)] before:left-0 before:w-full before:pointer-events-none before:[background:rgba(var(--color-accent-rgb),.4)]'
              }
              title={title2}
            >
              {label}
            </a>
          </h2>
        </div>
      </div>
    </div>
  );
}
