import { AppError } from "../../exception/AppError";
import { findUserById } from "../../repository/user";
import { createAccessToken, createRefreshToken } from "../../utils";
import { response } from "../../utils";

export async function signInService({
  body,
  set,
  cookie: { refresh_token, access_token },
}: any) {
  const { userId, password } = body;
  let res = null;
  try {
    if (!userId || !password) throw new AppError("Credentials missing", 400);

    const user = await findUserById(userId);
    if (user == null) throw new AppError("Invalid Credentials", 401);
    if (user.verified === false)
      throw new AppError("Please verify the email", 401);

    const verify = await Bun.password.verify(password, user.password_hash);

    if (!verify) {
      throw new AppError("Invalid credentials", 401);
    }

    const accessToken = await createAccessToken(user?.id);
    const refreshToken = await createRefreshToken(user?.id);

    refresh_token.set({
      value: refreshToken,
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 15,
    });

    access_token.set({
      value: accessToken,
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 1,
    });

    res = response({ access_token: accessToken }, "Login Successfull", true);
  } catch (e: any) {
    set.status = e?.statusCode || 400;
    res = response(null, e.message);
  }
  return res;
}
