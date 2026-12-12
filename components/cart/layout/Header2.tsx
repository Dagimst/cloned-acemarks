export default function Header2() {
  return (
    <div className="section-header flex flex-col mb-7.5 text-center min-[768px]:flex-col">
      <div className="section-header--content my-0 mx-auto w-full flex flex-col items-center min-[768px]:max-w-[70%]">
        <h2 className="h3 [font-family:Montserrat,_sans-serif] not-italic font-[600] text-[color:var(--color-body)] [text-rendering:optimizeLegibility] text-[length:calc(var(--font-heading-scale)_*_26px)] leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_30px))] mt-0 mb-0 tracking-[var(--font-heading-letter-spacing,_normal)] min-[768px]:text-[length:calc(var(--font-heading-scale)_*_30px)] min-[768px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_38px))] min-[1068px]:text-[length:calc(var(--font-heading-scale)_*_28px)] min-[1068px]:leading-[calc(var(--font-heading-line-height-scale)_*_calc(var(--font-heading-scale)_*_42px))]">
          Recently viewed products
        </h2>
        <div className="rte mt-[5px]">
          <p className="mb-0">Describe your recently viewed products here</p>
        </div>
      </div>
    </div>
  );
}
