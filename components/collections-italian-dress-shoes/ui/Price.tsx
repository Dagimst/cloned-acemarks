export type PriceProps = {
  text: string;
  text2: string;
};

export default function Price({ text, text2 }: PriceProps) {
  return (
    <span className="price block font-[400] text-[length:.9375rem] tracking-[.02em] text-[color:var(--color-price,_--color-accent)]">
      <del>
        <span className="amount opacity-[.4]">{text}</span>
      </del>
      <ins className="ml-2.5 no-underline">
        <span className="amount">{text2}</span>
      </ins>
      <small
        className={
          'unit-price hidden ml-[5px] text-[length:.75rem] text-[color:rgba(var(--color-accent-rgb),.55)] before:content-["("] after:content-[")"]'
        }
      >
        <span />
        <span className="unit-price-separator">/</span>
        <span />
      </small>
    </span>
  );
}
