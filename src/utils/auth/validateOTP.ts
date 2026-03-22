import { AppError } from "../../exception/AppError";
import { logTheOTP, verifyUserEmail } from "../../repository";
import { redisClient } from "../redis";

export async function validateOTP(userId: string, inputOTP: string) {
  const key = `otp:${userId}`;

  const data = await redisClient.hGetAll(key);

  if (!data || !data.otpHash) {
    throw new AppError("OTP expired", 400);
  }

  const attempts = Number(data.attempts);

  if (attempts >= 3) {
    await redisClient.del(key);
    throw new AppError("Too many attempts", 409);
  }

  const isValid = await Bun.password.verify(inputOTP, data.otpHash);

  if (!isValid) {
    await redisClient.hIncrBy(key, "attempts", 1);
    throw new AppError("Invalid OTP", 400);
  }

  await redisClient.del(key);
  await verifyUserEmail(userId);
  await logTheOTP(userId);
}
