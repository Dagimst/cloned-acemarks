export default function SpinnerIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      role="presentation"
      className="spinner [animation:rotator_1.4s_infinite_linear] pointer-events-none w-full h-full"
      viewBox="0 0 66 66"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className="spinner-path [stroke-dasharray:280] [stroke-dashoffset:0] [transform-origin:center] [animation:dash_1.4s_infinite_ease]"
        fill="none"
        strokeWidth="6"
        cx="33"
        cy="33"
        r="30"
        stroke="var(--color-accent)"
      />
    </svg>
  );
}
