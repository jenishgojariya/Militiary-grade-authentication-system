import { AppError } from "../../exception/AppError";
import { redisClient } from "../redis";

const MAX_REQUESTS_PER_DAY = 5;
const WINDOW = 86400; // 24 hours

export async function rateLimitOTP(userId: string) {
  const key = `rate:otp:${userId}`;

  const count = await redisClient.incr(key);

  if (count === 1) {
    // first request → start 24h window
    await redisClient.expire(key, WINDOW);
  }

  if (count > MAX_REQUESTS_PER_DAY) {
    throw new AppError("Daily OTP request limit reached", 429);
  }
}
