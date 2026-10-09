import {
  registerValidationSchema,
  loginValidationSchema,
} from "../validators/auth.validator.js";
import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const result = registerValidationSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const { name, email, password } = result.data;

  try {
    // 1. Find the author in the existing dataset
    const author = await prisma.author.findUnique({
      where: {
        email,
      },
    });

    

    // Author must exist in the dataset
    if (!author) {
      return res.status(403).json({
        message: "Registration is only available for registered authors",
      });
    }

    // 2. Check whether this author is already linked to a User
    if (author.userId) {
      return res.status(409).json({
        message: "This author account has already been registered",
      });
    }

    // 3. Check whether a User with this email already exists
    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    // 4. If User already exists, connect it to the Author
    if (existingUser) {
      const user = await prisma.user.update({
        where: {
          id: existingUser.id,
        },
        data: {
          author: {
            connect: {
              id: author.id,
            },
          },
        },
      });

      return res.status(200).json({
        message: "Existing user linked to author successfully",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    }

    // 5. If User doesn't exist, create a new one
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "AUTHOR",
        author: {
          connect: {
            id: author.id,
          },
        },
      },
    });

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};
export const login = async (req, res) => {
  const result = loginValidationSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.issues,
    });
  }

  const { email, password } = result.data;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "5d",
    },
  );

  return res.status(200).json({
    message: "Login successful",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};
