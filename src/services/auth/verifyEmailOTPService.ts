import { validateOTP } from "../../utils";
import { response } from "../../utils/response";

export async function verifyEmailOTPService({ body, set }: any) {
  try {
    await validateOTP(body.userId, body.otp);
    set.status = 200;
    return response(null, "OTP verification successful", true);
  } catch (e: any) {
    set.status = e?.statusCode || 400;
    return response(null, e.message);
  }
}
