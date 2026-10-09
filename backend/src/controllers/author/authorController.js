import prisma from "../../lib/prisma.js";

export const getAuthorDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;

    const author = await prisma.author.findUnique({
      where: {
        userId,
      },
      include: {
        books: true,
      },
    });

    if (!author) {
      return res.status(409).json({
        message: "author profile not found",
      });
    }

    const publishedBooks = author.books.filter(
      (book) => book.status === "Published & Live",
    ).length;

    const copiesSold = author.books.reduce(
      (total, book) => total + book.totalCopiesSold,
      0,
    );

    const totalRoyalty = author.books.reduce(
      (total, book) => total + book.totalRoyaltyEarned,
      0,
    );

    const royaltyPending = author.books.reduce(
      (total, book) => total + book.royaltyPending,
      0,
    );

    return res.status(200).json({
      author: {
        id: author.id,
        authorId: author.authorId,
        name: author.name,
        email: author.email,
        phone: author.phone,
        city: author.city,
        joinedDate: author.joinedDate,
      },

      stats: {
        publishedBooks,
        copiesSold,
        totalRoyalty,
        royaltyPending,
      },

      books: author.books,
    });
  } catch (error) {
    console.error("AUTHOR DASHBOARD ERROR:", error);

    return res.status(500).json({
      message: "Failed to load author dashboard",
    });
  }
};

export const getAuthorBooks = async (req, res) => {
  try {
    const userId = req.user.userId;

    const author = await prisma.author.findUnique({
      where: {
        userId,
      },
      select: {
        id: true,
        authorId: true,
        name: true,
        books: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!author) {
      return res.status(404).json({
        message: "Author profile not found",
      });
    }

    return res.status(200).json({
      author: {
        id: author.id,
        authorId: author.authorId,
        name: author.name,
      },
      books: author.books,
    });
  } catch (error) {
    console.error("AUTHOR BOOKS ERROR:", error);

    return res.status(500).json({
      message: "Failed to load books",
    });
  }
};
