import { Paperclip, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SubmitTicketForm from "../../components/author_ui/SubmitTicketForm";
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

        setError(error.response?.data?.message || "Failed to load books");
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
        bookId: form.bookId || null,
        subject: form.subject.trim(),
        description: form.description.trim(),
      });

      console.log("TICKET CREATED:", response.data);

      navigate("/author/tickets");
    } catch (error) {
      console.error("CREATE TICKET ERROR:", error);

      setError(
        error.response?.data?.message || "Failed to submit support query",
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
        <section className="mb-7">
          <h1 className="font-display text-[25px] font-medium tracking-[-.7px] sm:text-[27px]">
            Submit Support Query
          </h1>

          <p className="mt-1.5 text-sm text-muted">
            Tell the BookLeaf team what you need help with.
          </p>
        </section>

        <SubmitTicketForm
          books={books}
          form={form}
          onChange={handleChange}
          attachment={attachment}
          onAttachmentChange={setAttachment}
          onSubmit={handleSubmit}
          submitting={submitting}
          error={error}
        />
      </main>
    </div>
  );
}
