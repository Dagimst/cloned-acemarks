import OverflowVisibleIcon from "@/components/collections-italian-dress-shoes/icons/OverflowVisibleIcon";
import BoxBorderIcon from "@/components/collections-italian-dress-shoes/icons/BoxBorderIcon";

export type BorderProps = {
  text: string;
  style: React.CSSProperties;
  text2: string;
  text22: string;
};

export default function Border({ text, style, text2, text22 }: BorderProps) {
  return (
    <div className="box-border">
      <div className="oke-sr-rating box-border hidden [vertical-align:middle]">{text}</div>
      <div className="oke-sr-stars box-border inline-block [vertical-align:middle] leading-[1] mr-2">
        <div className="oke-stars box-border leading-[1] relative inline-block">
          <div className="oke-stars-background box-border">
            <OverflowVisibleIcon />
          </div>
          <div className="oke-stars-foreground overflow-hidden box-border absolute top-0 left-0" style={style}>
            <BoxBorderIcon />
          </div>
          <span className="border-label overflow-hidden p-0 m-[-1px] box-border [border:0] [clip:rect(0_0_0_0)] h-[1px] absolute w-[1px]">
            {text2}
          </span>
        </div>
      </div>
      <div className="oke-sr-count box-border inline-block [vertical-align:middle]">
        <span className="oke-sr-count-number box-border">{text22}</span>
        <span className="oke-sr-label-text box-border">{" Reviews"}</span>
      </div>
    </div>
  );
}
