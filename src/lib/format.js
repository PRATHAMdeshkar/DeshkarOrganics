export const rupees = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(Number(n) || 0);

// Indian mobile number: 10 digits starting 6-9. Accepts a pasted +91 or leading 0.
export const cleanPhone = (value) => {
  let d = String(value).replace(/\D/g, "");
  if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
  if (d.length > 10 && d.startsWith("0")) d = d.slice(1);
  return d.slice(0, 10);
};
export const isPhone = (d) => /^[6-9]\d{9}$/.test(d);
