import SpinnerIcon3 from "@/components/collections-italian-dress-shoes/icons/SpinnerIcon3";

export default function ProductCardQuickviewSection12() {
  return (
    <quick-view
      className="product-card-quickview py-2.5 px-[5px] absolute bottom-[3px] right-[5px] w-auto z-[20] text-[color:#000] flex items-center justify-center text-center [transform:translateY(100%)] [transition:all_.25s_linear]"
      href="#Product-Drawer"
      data-product-handle="penny-loafer-avio-antique-and-black-leather"
      tabIndex={-1}
    >
      <div className="loading-overlay flex w-10 h-10 absolute top-[50%] left-[50%] z-[20] leading-[0] [transform:translate3d(-50%,-50%,0)] opacity-[0] items-center justify-center">
        <SpinnerIcon3 />
      </div>
      <span className="leading-[1] text-[length:10px] font-[600] tracking-[0] pr-0 whitespace-nowrap uppercase opacity-[1] min-[768px]:text-[length:12px]">
        Quick view
      </span>
    </quick-view>
  );
}
