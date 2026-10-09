
import { Clock3 } from "lucide-react";

function OriginalQuery({ ticket }) {
  return (
    <section className="mt-5 rounded-[10px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold">Original Query</h2>

        <span className="flex items-center gap-1 text-[10px] text-muted">
          <Clock3 size={12} />
          {new Date(ticket.createdAt).toLocaleString("en-IN")}
        </span>
      </div>

      <div className="mt-4 rounded-lg bg-[#f7f9f7] p-4">
        <p className="whitespace-pre-wrap text-sm leading-6 text-[#46514b]">
          {ticket.description}
        </p>
      </div>
    </section>
  );
}

export default OriginalQuery;