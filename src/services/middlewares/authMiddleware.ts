import { AppError } from "../../exception/AppError";
import { verifyAccessToken, createAccessToken } from "../../utils";
import { verifyRefreshToken } from "../../utils/auth/token";

export const authMiddleware = ({ headers, cookie, store, set }: any) => {
  const authHeader = headers.authorization;
  let token = authHeader?.split(" ")[1];
  console.log(token);

  // 1️⃣ Verify access token
  if (token) {
    const payload = verifyAccessToken(token);

    if (payload) {
      store.user = payload;
      return;
    }
  }

  // 2️⃣ Access expired → check refresh token
  const refreshToken = cookie.refreshToken?.value;

  if (!refreshToken) {
    set.status = 401;
    throw new Error("Unauthorized");
  }

  const refreshPayload = verifyRefreshToken(refreshToken);

  if (!refreshPayload) {
    cookie.refreshToken.remove();
    set.status = 401;
    throw new AppError("Session expired, please login again", 401);
  }

  // 3️⃣ Generate new access token
  const newAccessToken = createAccessToken(refreshPayload.userId);

  cookie.accessToken.set({
    value: newAccessToken,
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 60 * 15,
  });
};
