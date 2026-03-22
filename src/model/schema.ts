import { t } from "elysia";

export const userSchema = t.Union([
  t.Object(
    {
      provider: t.Literal("GOOGLE"),
      accessToken: t.String(),
    },
    { additionalProperties: false },
  ),
  t.Object(
    {
      provider: t.Literal("LOCAL"),
      email: t.String({ format: "email" }),
      name: t.String(),
      password: t.String(),
    },
    { additionalProperties: false },
  ),
]);

export const otpSchema = t.Object({
  userId: t.String(),
  otp: t.String(),
});

export const loginSchema = t.Object({
  userId: t.String(),
  password: t.String(),
});
