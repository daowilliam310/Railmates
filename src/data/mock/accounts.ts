import { type MockAccount } from "@/data/mock/types";

export const jamieLee: MockAccount = {
  userId: "user-jamie",
  email: "jamie@railmates.app",
  displayName: "Jamie Lee",
  initials: "JL",
};

export function initialsFrom(displayName: string): string {
  const parts = displayName
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  const letters = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "");
  const initials = letters.join("");
  return initials.length > 0 ? initials : "?";
}
