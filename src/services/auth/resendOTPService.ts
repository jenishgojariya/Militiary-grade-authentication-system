import { AppError } from "../../exception/AppError";
import { findUserFieldById } from "../../repository/user";
import { generateOTP, rateLimitOTP, sendEmail } from "../../utils";
import { response } from "../../utils/response";

export async function resendOTPService({ headers, set }: any) {
  let res;
  try {
    const userId = headers["user_id"];
    const isVerified = await findUserFieldById(userId, "verified");
    if (isVerified) throw new AppError("Email already verified", 409);
    await rateLimitOTP(userId);

    const otp = await generateOTP(userId);

    const email = await findUserFieldById(userId, "email");
    await sendEmail(email, otp);
    res = response(null, "OTP resend successfully", true);
  } catch (e: any) {
    set.status = e?.statusCode || 400;
    res = response(
      null,
      e.message || "Error sending the OTP.Please enter the correct details",
    );
  }
  return res;
}
