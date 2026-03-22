import { createUser } from "../../repository/user";
import { generateOTP, rateLimitOTP, sendEmail } from "../../utils";
import { response } from "../../utils/response";

export async function signUpService({ body, set }: any) {
  try {
    const user = await createUser(body);
    await rateLimitOTP(user.id);
    const otp = await generateOTP(user.id);
    await sendEmail(user.email, otp);
    set.status = 201;
    return response(user, "User registered successfully", true);
  } catch (e: any) {
    set.status = e?.statusCode || 400;
    return response(null, e.message);
  }
}
