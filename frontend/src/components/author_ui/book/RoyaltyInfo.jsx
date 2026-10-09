import { IndianRupee } from "lucide-react";
const RoyaltyInfo = ({ label, value }) => {
  return (
    <div>
      <p className="text-[10px] text-muted">{label}</p>

      <div className="mt-1 flex items-center gap-0.5 text-[13px] font-semibold">
        <IndianRupee size={12} />
        {value.toLocaleString("en-IN")}
      </div>
    </div>
  );
};

export default RoyaltyInfo;
