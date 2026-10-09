export function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-[#eff2f0] text-[#5f6964]",
    high: "bg-[#fff6df] text-[#9a640c]",
    critical: "bg-[#fff0ee] text-[#ad3636]",
    medium: "bg-[#f1edfa] text-[#6b568a]",
    low: "bg-[#edf1ef] text-[#64716b]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold leading-none ${
        tones[tone] || tones.neutral
      }`}
    >
      {children}{" "}
    </span>
  );
}

function IconBox({ children, tone = "leaf" }) {
  const styles = {
    leaf: "bg-[#f0f4f1] text-[#2d6a4f]",
    warm: "bg-[#fff6df] text-[#9a640c]",
    danger: "bg-[#fff0ee] text-[#ad3636]",
  };

  return (
    <span
      className={`grid h-[31px] w-[31px] place-items-center rounded-[7px] ${styles[tone]}`}
    >
      {children}{" "}
    </span>
  );
}

export default function DashboardMetric({
  label,
  value,
  detail,
  icon,
  tone = "leaf",
}) {
  return (
    <div className="min-w-0 rounded-[10px] border border-[#dfe5e1] bg-white p-4 shadow-sm">
      {" "}
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#66716b]">
        {" "}
        <span>{label}</span> <IconBox tone={tone}>{icon}</IconBox>{" "}
      </div>
      <strong className="mt-2 block text-2xl tracking-tight">
        {value ?? 0}
      </strong>
      <small className="text-[11px] text-[#66716b]">{detail}</small>
    </div>
  );
}
