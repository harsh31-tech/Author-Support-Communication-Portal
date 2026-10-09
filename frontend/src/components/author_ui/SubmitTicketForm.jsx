
import { Paperclip, Send } from "lucide-react";

export default function SubmitTicketForm({
  books,
  form,
  onChange,
  attachment,
  onAttachmentChange,
  onSubmit,
  submitting,
  error,
}) {
  return (
    <form
      onSubmit={onSubmit}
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
          onChange={onChange}
          className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-xs outline-none focus:border-leaf"
        >
          <option value="">General / Account Level</option>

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
          onChange={onChange}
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
          onChange={onChange}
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
            {attachment ? attachment.name : "Attach a file"}
          </span>

          <input
            type="file"
            className="hidden"
            onChange={(event) =>
              onAttachmentChange(event.target.files?.[0] || null)
            }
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
          {submitting ? "Submitting..." : "Submit Query"}
        </button>
      </div>
    </form>
  );
}