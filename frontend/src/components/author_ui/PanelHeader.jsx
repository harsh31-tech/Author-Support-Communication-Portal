
const PanelHeader = ({ title, subtitle, action, onClick })=> {
  return (
    <div className="flex items-center justify-between px-5 py-[18px]">
      <div>
        <h2 className="font-display text-sm font-medium">{title}</h2>
        <p className="mt-1 text-[11px] text-muted">{subtitle}</p>
      </div>
      {action && (
        <button onClick={onClick} className="text-[11px] font-bold text-leaf">
          {action}
        </button>
      )}
    </div>
  );
}

export default PanelHeader
