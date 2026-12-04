import { FREE_SHIPPING_THRESHOLD } from "../data/products";

export interface ShippingMethod {
  id: "standard" | "express" | "overnight";
  label: string;
  eta: string;
  price: number;
  /** Free when the subtotal reaches this amount. */
  freeOver?: number;
}

export const SHIPPING_METHODS: ShippingMethod[] = [
  { id: "standard", label: "Standard", eta: "5 to 7 business days", price: 6.95, freeOver: FREE_SHIPPING_THRESHOLD },
  { id: "express", label: "Express", eta: "2 to 3 business days", price: 14.95 },
  { id: "overnight", label: "Overnight", eta: "Next business day", price: 29.95 },
];

export function shippingCost(method: ShippingMethod, subtotal: number): number {
  if (method.freeOver !== undefined && subtotal >= method.freeOver) return 0;
  return method.price;
}

/** Demo order numbers like "STF-4K8Q2Z". */
export function makeOrderNumber(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "";
  for (let i = 0; i < 6; i++) id += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `STF-${id}`;
}

export interface ShippingForm {
  email: string;
  firstName: string;
  lastName: string;
  address1: string;
  address2: string;
  city: string;
  region: string;
  postal: string;
  country: "US" | "CA";
  phone: string;
}

export const EMPTY_SHIPPING_FORM: ShippingForm = {
  email: "",
  firstName: "",
  lastName: "",
  address1: "",
  address2: "",
  city: "",
  region: "",
  postal: "",
  country: "US",
  phone: "",
};

export type FormErrors = Partial<Record<keyof ShippingForm, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const US_ZIP = /^\d{5}(-\d{4})?$/;
const CA_POSTAL = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;

export function validateField(field: keyof ShippingForm, form: ShippingForm): string | undefined {
  const value = form[field].trim();
  switch (field) {
    case "email":
      if (!value) return "Enter your email address.";
      if (!EMAIL.test(value)) return "Enter a valid email, like name@example.com.";
      return undefined;
    case "firstName":
      return value ? undefined : "Enter your first name.";
    case "lastName":
      return value ? undefined : "Enter your last name.";
    case "address1":
      return value.length >= 4 ? undefined : "Enter your street address.";
    case "city":
      return value ? undefined : "Enter your city.";
    case "region":
      return value.length >= 2 ? undefined : form.country === "US" ? "Enter your state." : "Enter your province.";
    case "postal":
      if (!value) return form.country === "US" ? "Enter your ZIP code." : "Enter your postal code.";
      if (form.country === "US" && !US_ZIP.test(value)) return "ZIP codes have 5 digits, like 80302.";
      if (form.country === "CA" && !CA_POSTAL.test(value)) return "Postal codes look like K1A 0B1.";
      return undefined;
    case "phone":
      return !value || value.replace(/\D/g, "").length >= 10 ? undefined : "Phone numbers need at least 10 digits.";
    default:
      return undefined;
  }
}

export const VALIDATED_FIELDS: (keyof ShippingForm)[] = ["email", "firstName", "lastName", "address1", "city", "region", "postal", "phone"];

export function validateForm(form: ShippingForm): FormErrors {
  const errors: FormErrors = {};
  for (const field of VALIDATED_FIELDS) {
    const error = validateField(field, form);
    if (error) errors[field] = error;
  }
  return errors;
}
