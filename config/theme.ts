export const christmasTheme = true;

export const christmasEndDate = "2027-01-06";

export const christmasCopy = {
  pill: "Wishing you a joyful holiday season",
  ribbon: "Christmas Offer",
  fallbackBanner: "Happy holidays from The B.Shop Africa",
};

export function isChristmasWindowOpen(now: Date = new Date()): boolean {
  const end = new Date(`${christmasEndDate}T23:59:59`);
  return now.getTime() <= end.getTime();
}

export const christmasHiddenPaths = [
  "/cart",
  "/checkout",
  "/login",
  "/signup",
  "/forgot-password",
  "/dashboard",
  "/admin",
];
