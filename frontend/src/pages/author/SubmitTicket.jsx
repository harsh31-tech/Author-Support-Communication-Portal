import { ArrowLeft, Paperclip, Plus, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function SubmitTicket() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    bookId: "",
    subject: "",
    description: "",
  });

  const [attachment, setAttachment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await api.get("/author/books");
        setBooks(response.data.books);
      } catch (error) {
        console.error("BOOKS ERROR:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load books"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.subject.trim() || !form.description.trim()) {
      setError("Subject and description are required.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await api.post("/author/tickets", {
        bookId: form.bookId || undefined,
        subject: form.subject.trim(),
        description: form.description.trim(),
      });

      console.log("TICKET CREATED:", response.data);

      navigate("/author/tickets");
    } catch (error) {
      console.error("CREATE TICKET ERROR:", error);

      setError(
        error.response?.data?.message ||
          "Failed to submit support query"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <main className="mx-auto max-w-[850px] px-4 pb-16 pt-7 sm:px-6 lg:px-9">
        <button
          onClick={() => navigate("/author/tickets")}
          className="mb-6 flex items-center gap-2 text-[11px] font-semibold text-muted hover:text-leaf"
        >
          <ArrowLeft size={15} />
          Back to My Tickets
        </button>

        <section className="mb-7">

          <h1 className="font-display text-[25px] font-medium tracking-[-.7px] sm:text-[27px]">
            Submit Support Query
          </h1>

          <p className="mt-1.5 text-sm text-muted">
            Tell the BookLeaf team what you need help with.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="rounded-[10px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(18,33,24,.04),0_8px_24px_rgba(18,33,24,.035)] sm:p-7"
        >
          {error && (
            <div className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-xs text-red-600">
              {error}
            </div>
          )}

          <div className="mb-5">
            <label className="mb-2 block text-[11px] font-bold text-ink">
              Which book is this about?
            </label>

            <select
              name="bookId"
              value={form.bookId}
              onChange={handleChange}
              className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-xs outline-none focus:border-leaf"
            >
              <option value="">
                General / Account Level
              </option>

              {books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-[11px] font-bold text-ink">
              Subject
            </label>

            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What do you need help with?"
              className="w-full rounded-lg border border-line px-3 py-2.5 text-xs outline-none focus:border-leaf"
            />
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-[11px] font-bold text-ink">
              Detailed description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={7}
              placeholder="Describe your issue in detail..."
              className="w-full resize-none rounded-lg border border-line px-3 py-2.5 text-xs outline-none focus:border-leaf"
            />
          </div>

          <div className="mb-7">
            <label className="mb-2 block text-[11px] font-bold text-ink">
              Attachment
              <span className="ml-1 font-normal text-muted">
                (optional)
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-line px-4 py-4 text-xs text-muted hover:bg-[#fafcfb]">
              <Paperclip size={15} />

              <span>
                {attachment
                  ? attachment.name
                  : "Attach a file"}
              </span>

              <input
                type="file"
                className="hidden"
                onChange={(event) => {
                  setAttachment(event.target.files?.[0] || null);
                }}
              />
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center rounded-[7px] bg-leaf px-4 py-2.5 text-[12px] font-semibold text-black shadow-sm hover:bg-leaf-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={15} className="mr-2" />

              {submitting
                ? "Submitting..."
                : "Submit Query"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}