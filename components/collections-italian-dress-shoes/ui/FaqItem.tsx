export type FaqItemProps = {
  text: string;
  description: string;
};

export default function FaqItem({ text, description }: FaqItemProps) {
  return (
    <details className="faq-item py-4 px-0 [border-bottom:1px_solid_#e5e5e5]">
      <summary className="faq-item__question text-[length:16px] font-[600] cursor-pointer [list-style:none] flex justify-between items-center text-[color:#000] after:content-['+'] after:text-[length:20px] after:font-[400] after:[transition:transform_0.2s] after:shrink-0">
        {text}
      </summary>
      <div className="faq-item__answer pt-3 pr-6">
        <p className="m-0 text-[length:15px] leading-[1.6] text-[color:#444]">{description}</p>
      </div>
    </details>
  );
}
