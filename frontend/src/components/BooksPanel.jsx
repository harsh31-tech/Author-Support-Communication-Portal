import { useNavigate } from "react-router-dom";
import PanelHeader from "./author_ui/PanelHeader";
const BooksPanel = ({ books }) => {
  const navigate = useNavigate();
  return (
    <section className="rounded-[10px] border border-line bg-white shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)]">
      <PanelHeader
        onClick={() => navigate("/author/books")}
        title="Your books"
        subtitle="Publishing progress and performance"
        action="View all →"
      />

      <div className="border-t border-[#ebefec]">
        {books.map((book) => (
          <button
            key={book.id}
            className="flex w-full items-center gap-3 border-b border-[#ebefec] px-3 py-3 text-left last:border-0 hover:bg-[#fafcfb] sm:px-5"
          >
            <div className="grid h-[52px] w-10 shrink-0 place-items-center rounded-[3px_6px_6px_3px] bg-leaf text-[10px] font-semibold tracking-wider text-white shadow-sm">
              {book.title
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 3)
                .toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <strong className="block text-[13px]">{book.title}</strong>

              <small className="my-1.5 block truncate text-[10px] text-muted">
                {book.genre}
                {book.publicationDate &&
                  ` · Published ${new Date(
                    book.publicationDate,
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}`}
              </small>

              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                    book.status === "Published & Live"
                      ? "bg-leaf-soft text-leaf"
                      : "bg-[#f5f5f5] text-muted"
                  }`}
                >
                  {book.status}
                </span>

                <em className="hidden text-[10px] not-italic text-muted sm:block">
                  {book.totalCopiesSold.toLocaleString("en-IN")} copies sold
                </em>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default BooksPanel;
