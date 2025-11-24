import { randomInt } from "crypto";

export function generateOTP(): string {
  return randomInt(100000, 999999).toString();
}

export function getOTPExpiry(): Date {
  const expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + 10); // OTP expires in 10 minutes
  return expiry;
}

export function isOTPExpired(expiresAt: Date): boolean {
  return new Date() > expiresAt;
}
