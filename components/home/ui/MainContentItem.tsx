export type MainContentItemProps = {
  title: string;
  text: string;
};

export default function MainContentItem({ title, text }: MainContentItemProps) {
  return (
    <div className="main-content-item-box gap-3 flex flex-col">
      <h3 className="main-content-item-title m-0 text-[length:24px] font-[400] text-[color:#1c1c1c] leading-[1.3] max-[990px]:text-[length:calc(24px_*_0.85)]">
        {title}
      </h3>
      <div className="main-content-item-box-2 m-0 text-[length:16px] text-[color:#1c1c1c] leading-[1.6] max-[990px]:text-[length:calc(16px_*_0.9)]">
        {text}
      </div>
    </div>
  );
}
