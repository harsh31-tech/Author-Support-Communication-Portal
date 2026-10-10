-- AlterTable
ALTER TABLE "Ticket" ADD COLUMN     "aiResponseDraft" TEXT,
ADD COLUMN     "aiSuggestedCategory" "TicketCategory",
ADD COLUMN     "aiSuggestedPriority" "TicketPriority";
