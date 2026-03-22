import Elysia from "elysia";
import { loginSchema, otpSchema, userSchema } from "../../model/schema";
import {
  resendOTPService,
  signUpService,
  verifyEmailOTPService,
  signInService,
} from "../../services";

const authRoute = new Elysia({
  prefix: "/auth",
})
  .post("/signup", signUpService, {
    body: userSchema,
  })
  .get("/resend-otp", resendOTPService)
  .post("verify-email-otp", verifyEmailOTPService, {
    body: otpSchema,
  })
  .post("/signin", signInService, {
    body: loginSchema,
  });
export default authRoute;
