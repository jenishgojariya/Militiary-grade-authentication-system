import {
  signInService,
  resendOTPService,
  signUpService,
  verifyEmailOTPService,
} from "./auth";
import { getDashboard } from "./dashboard";
import { authMiddleware } from "./middlewares";

export {
  //  Auth routes
  signUpService,
  verifyEmailOTPService,
  resendOTPService,
  signInService,

  // Authorization middleware
  authMiddleware,

  // Dashboard services
  getDashboard,
};
