type NeuralBrandMarkProps = {
  className?: string;
  title?: string;
};

/** Marca vectorial inspirada en malla de circuito / red neuronal (rectángulos redondeados, conectores). */
export function NeuralBrandMark({ className, title }: NeuralBrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title ?? undefined}
    >
      {title ? <title>{title}</title> : null}
      <g stroke="white" strokeOpacity={0.55} strokeWidth={0.65} strokeLinecap="round">
        <rect x={3} y={5} width={12} height={9} rx={2.5} fill="#2a302d" />
        <rect x={3} y={16} width={12} height={9} rx={2.5} fill="#2a302d" />
        <rect x={3} y={27} width={12} height={8} rx={2.5} fill="#2a302d" />
        <rect x={18} y={3} width={11} height={8} rx={2.5} fill="var(--brand, #009639)" />
        <rect x={18} y={13} width={19} height={10} rx={2.5} fill="var(--brand, #009639)" />
        <rect x={18} y={25} width={19} height={12} rx={2.5} fill="var(--brand, #009639)" />
        <rect x={31} y={3} width={6} height={8} rx={2} fill="var(--brand, #009639)" />
        <line x1={15} y1={9.5} x2={18} y2={9.5} />
        <line x1={15} y1={20.5} x2={18} y2={20.5} />
        <line x1={27.5} y1={11} x2={27.5} y2={13} />
        <line x1={27.5} y1={23} x2={27.5} y2={25} />
        <line x1={22} y1={18} x2={33} y2={18} />
        <line x1={22} y1={31} x2={33} y2={31} />
        <circle cx={27.5} cy={18} r={1.35} fill="white" fillOpacity={0.9} stroke="none" />
        <circle cx={27.5} cy={31} r={1.35} fill="white" fillOpacity={0.9} stroke="none" />
      </g>
    </svg>
  );
}
