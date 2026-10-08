import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const adapter = new PrismaPg({
    connectionString : process.env.DATABASE_URL,
})

const prisma = new PrismaClient({
    adapter,
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {

  const filePath = path.join(
    __dirname,
    "..",
    "bookleaf_sample_data (full stack) (2).json"
  );

  const fileData = fs.readFileSync(filePath, "utf-8");
  const data = JSON.parse(fileData);

  console.log(`Found ${data.authors.length} authors`);

  for (const authorData of data.authors) {
    const author = await prisma.author.upsert({
      where: {
        authorId: authorData.author_id,
      },
      update: {
        name: authorData.name,
        email: authorData.email,
        phone: authorData.phone,
        city: authorData.city,
        joinedDate: new Date(authorData.joined_date),
      },
      create: {
        authorId: authorData.author_id,
        name: authorData.name,
        email: authorData.email,
        phone: authorData.phone,
        city: authorData.city,
        joinedDate: new Date(authorData.joined_date),
      },
    });

    console.log(`Author inserted: ${author.name}`);

    for (const bookData of authorData.books) {
      await prisma.book.upsert({
        where: {
          bookId: bookData.book_id,
        },
        update: {
          title: bookData.title,
          isbn: bookData.isbn,
          genre: bookData.genre,
          publicationDate: bookData.publication_date
            ? new Date(bookData.publication_date)
            : null,
          status: bookData.status,
          mrp: bookData.mrp,
          authorRoyaltyPerCopy: bookData.author_royalty_per_copy,
          totalCopiesSold: bookData.total_copies_sold,
          totalRoyaltyEarned: bookData.total_royalty_earned,
          royaltyPaid: bookData.royalty_paid,
          royaltyPending: bookData.royalty_pending,
          lastRoyaltyPayoutDate: bookData.last_royalty_payout_date
            ? new Date(bookData.last_royalty_payout_date)
            : null,
          printPartner: bookData.print_partner,
          availableOn: bookData.available_on,
          authorId: author.id,
        },
        create: {
          bookId: bookData.book_id,
          title: bookData.title,
          isbn: bookData.isbn,
          genre: bookData.genre,
          publicationDate: bookData.publication_date
            ? new Date(bookData.publication_date)
            : null,
          status: bookData.status,
          mrp: bookData.mrp,
          authorRoyaltyPerCopy: bookData.author_royalty_per_copy,
          totalCopiesSold: bookData.total_copies_sold,
          totalRoyaltyEarned: bookData.total_royalty_earned,
          royaltyPaid: bookData.royalty_paid,
          royaltyPending: bookData.royalty_pending,
          lastRoyaltyPayoutDate: bookData.last_royalty_payout_date
            ? new Date(bookData.last_royalty_payout_date)
            : null,
          printPartner: bookData.print_partner,
          availableOn: bookData.available_on,
          authorId: author.id,
        },
      });

      console.log(`  Book inserted: ${bookData.title}`);
    }
  }

  console.log("\nSeed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed:");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });