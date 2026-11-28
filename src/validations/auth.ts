import * as yup from "yup";
import { toEnglishDigits } from "@/utils/numberFormatter";

export const sendOTPSchema = yup.object({
  phoneNumber: yup
    .string()
    .transform((_, originalValue) =>
      toEnglishDigits(String(originalValue ?? "")),
    )
    .required("پر کردن این فیلد الزامی است!")
    .matches(/^09\d{9}$/, "شماره همراه معتبر نیست"),
});

export const checkOTPSchema = yup.object({
  phoneNumber: yup
    .string()
    .transform((_, originalValue) =>
      toEnglishDigits(String(originalValue ?? "")),
    )
    .required(),
  otp: yup
    .string()
    .transform((_, originalValue) =>
      toEnglishDigits(String(originalValue ?? "")),
    )
    .required("کد تأیید الزامی است")
    .matches(/^\d{6}$/, "کد تأیید باید ۶ رقم باشد"),
});

export type SendOTPFormValues = yup.InferType<typeof sendOTPSchema>;
export type CheckOTPFormValues = yup.InferType<typeof checkOTPSchema>;
