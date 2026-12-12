export default function GraphicIcon() {
  return (
    <svg
      aria-hidden="true"
      style={{ position: "absolute", width: "0", height: "0", overflow: "hidden" } as React.CSSProperties}
    >
      <defs>
        <symbol id="oke-star-empty" style={{ overflow: "visible" } as React.CSSProperties}>
          <path
            id="star-thin--empty"
            fill="var(--oke-stars-backgroundColor)"
            stroke="var(--oke-stars-borderColor)"
            strokeWidth="var(--oke-stars-borderWidth)"
            d="M9.944 6.4L8 0L6.056 6.4H0L4.944 9.928L3.064 16L8 12.248L12.944 16L11.064 9.928L16 6.4H9.944Z"
          />
        </symbol>
        <symbol id="oke-star-filled" style={{ overflow: "visible" } as React.CSSProperties}>
          <path
            id="star-thin--filled"
            fill="var(--oke-stars-foregroundColor)"
            stroke="var(--oke-stars-borderColor)"
            strokeWidth="var(--oke-stars-borderWidth)"
            d="M9.944 6.4L8 0L6.056 6.4H0L4.944 9.928L3.064 16L8 12.248L12.944 16L11.064 9.928L16 6.4H9.944Z"
          />
        </symbol>
      </defs>
    </svg>
  );
}
