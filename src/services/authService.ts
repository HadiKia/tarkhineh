import {
  SendOTPFormValues,
  CheckOTPFormValues,
  UpdateProfileResponse,
  UpdateProfilePayload,
} from "@/types";
import http from "./httpService";
import { toEnglishDigits } from "@/utils/numberFormatter";

export function getOTP(data: SendOTPFormValues) {
  return http
    .post("/user/get-otp", {
      ...data,
      phoneNumber: toEnglishDigits(data.phoneNumber).trim(),
    })
    .then(({ data }) => data.data);
}

export function checkOTP(data: CheckOTPFormValues) {
  return http
    .post("/user/check-otp", {
      ...data,
      phoneNumber: toEnglishDigits(data.phoneNumber).trim(),
      otp: toEnglishDigits(data.otp).trim(),
    })
    .then(({ data }) => data.data);
}

export function getUserProfile(options?: { cookieHeader?: string }) {
  return http
    .get("/user/profile", {
      headers: options?.cookieHeader
        ? { Cookie: options.cookieHeader }
        : undefined,
    })
    .then(({ data }) => data.data);
}

export function updateProfile(payload: UpdateProfilePayload) {
  const body = new FormData();

  body.append("name", payload.name);
  body.append("email", payload.email);
  body.append("biography", payload.biography ?? "");
  if (payload.phoneNumber) body.append("phoneNumber", payload.phoneNumber);

  if (payload.avatarUrl instanceof File) {
    body.append("avatarUrl", payload.avatarUrl);
  } else if (payload.avatarUrl === null) {
    body.append("avatarUrl", "null");
  }

  return http
    .patch<UpdateProfileResponse>("/user/update", body)
    .then(({ data }) => data);
}

export function logout() {
  return http.post("/user/logout");
}
