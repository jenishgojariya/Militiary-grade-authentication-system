import { AppError } from "../../exception/AppError";
import { redisClient } from "../redis";

const OTP_TTL = 120; // seconds
const OTP_ATTEMPTS = 0;

export async function generateOTP(userId: string, length = 6) {
  const key = `otp:${userId}`;

  const exists = await redisClient.exists(key);

  if (exists) {
    throw new AppError(
      "OTP already generated. Please wait before requesting again.",
      409,
    );
  }

  // generate numeric OTP
  const min = 10 ** (length - 1);
  const max = 10 ** length - 1;
  const otp = Math.floor(Math.random() * (max - min + 1) + min).toString();

  // hash OTP
  const otpHash = await Bun.password.hash(otp, {
    algorithm: "bcrypt",
    cost: 10,
  });

  // store in Redis
  await redisClient.hSet(key, {
    otpHash,
    attempts: OTP_ATTEMPTS,
  });

  await redisClient.expire(key, OTP_TTL);

  return otp;
}
