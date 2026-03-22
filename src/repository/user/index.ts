import { compare } from "bcryptjs";
import { AppError } from "../../exception/AppError";
import { prisma } from "../../utils/prisma";

export const createUser = async (data: any) => {
  const isExist = await prisma.user.findUnique({
    where: { email: data.email },
  });
  const { password, ...remainingData } = data;

  if (isExist) {
    throw new AppError("Email already exists", 409);
  }

  const hash = await Bun.password.hash(password, {
    algorithm: "argon2id",
  });

  return await prisma.user.create({
    data: {
      ...remainingData,
      password_hash: hash,
    },
  });
};

export const findUserById = async (userId: string) => {
  return await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });
};

export const findUserFieldById = async <K extends keyof any>(
  userId: string,
  field: K,
) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      [field]: true,
    } as any,
  });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user[field as keyof typeof user];
};

export const verifyUserEmail = async (userId: string) => {
  await prisma.user.update({
    where: { id: userId },
    data: { verified: true },
  });
};

export const logTheOTP = async (userId: string) => {
  await prisma.oTP_Log.create({
    data: {
      userId,
      verified: true,
    },
  });
};
