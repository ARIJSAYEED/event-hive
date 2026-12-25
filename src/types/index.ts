export type Role = "admin" | "organizer" | "attendee";
export const USER_ROLE = {
  admin: "admin",
  organizer: "organizer",
  attendee: "attendee",
} as const;
