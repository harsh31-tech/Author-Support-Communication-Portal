

const MetricCard = ({ title, value, note, icon, warm, positive }) =>{
  return (
    <div className="rounded-[10px] border border-line bg-white p-[18px] shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <div className="flex items-center justify-between text-xs font-semibold text-muted">
        <span>{title}</span>
        <span
          className={`grid h-[31px] w-[31px] place-items-center rounded-[7px] ${
            warm ? "bg-amber-soft text-amber" : "bg-[#f0f4f1] text-leaf"
          }`}
        >
          {icon}
        </span>
      </div>
      <strong className="mt-2 block font-display text-2xl tracking-[-.5px]">
        {value}
      </strong>
      <small
        className={
          positive ? "text-[11px] text-leaf" : "text-[11px] text-muted"
        }
      >
        {note}
      </small>
    </div>
  );
}

export default MetricCard
