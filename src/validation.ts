import type { DeliveryDetails, FieldValidity } from "./types";

const EMAIL_RE = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
export const PHONE_CHARS_RE = /^[0-9,+()-]*$/;
export const ADDRESS_MAX_LENGTH = 120;

const isValidPhone = (value: string) => value.length >= 6 && value.length <= 20;

export function validateDelivery(details: DeliveryDetails): FieldValidity {
  return {
    email: EMAIL_RE.test(details.email),
    phoneNumber: isValidPhone(details.phoneNumber),
    address: details.address.length > 0,
    dropshipName: details.dropshipName.length > 0,
    dropshipNumber: isValidPhone(details.dropshipNumber),
  };
}

export function canContinueToPayment(
  validity: FieldValidity,
  dropshipping: boolean,
) {
  const base = validity.email && validity.phoneNumber && validity.address;
  return dropshipping
    ? base && validity.dropshipName && validity.dropshipNumber
    : base;
}
