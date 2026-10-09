const categoryLabels = {
  ROYALTY_PAYMENTS: "Royalty & Payments",
  ISBN_METADATA: "ISBN & Metadata Issues",
  PRINTING_QUALITY: "Printing & Quality",
  DISTRIBUTION_AVAILABILITY: "Distribution & Availability",
  BOOK_STATUS_PRODUCTION: "Book Status & Production Updates",
  GENERAL_INQUIRY: "General Inquiry",
};

const categoryColors = [
  "bg-[#2d6a4f]",
  "bg-[#7c9789]",
  "bg-[#8e78ac]",
  "bg-[#c79b54]",
  "bg-[#a8b0ab]",
  "bg-[#527a9b]",
];

export default function Categories({ breakdown = [], totalTickets = 0 }) {
  const counts = Object.fromEntries(
    breakdown.map((item) => [item.category, item._count._all]),
  );

  return (
    <section className="rounded-[10px] border border-[#dfe5e1] bg-white p-5 shadow-sm">
      {" "}
      <h2 className="text-sm font-semibold">Categories</h2>
      <p className="mt-1 text-[11px] text-[#66716b]">
        Ticket distribution by category
      </p>
      <div className="mt-5">
        {Object.entries(categoryLabels).map(([key, label], index) => (
          <div
            key={key}
            className="flex items-center justify-between gap-3 border-t border-[#ebefec] py-3 text-[11px] last:border-b"
          >
            <span className="flex min-w-0 items-center gap-2.5 text-[#66716b]">
              <i
                className={`h-2.5 w-2.5 flex-none rounded-sm ${categoryColors[index]}`}
              />

              <span>{label}</span>
            </span>

            <strong className="flex-none">{counts[key] || 0}</strong>
          </div>
        ))}

        <p className="mt-3 text-[10px] text-[#8b958f]">
          {totalTickets} total tickets
        </p>
      </div>
    </section>
  );
}
