export type UserRole = "ADMIN" | "USER" | "SPECIALIST" | "GUEST";
export type AccessibilityModule = "vision" | "hearing" | "learning" | "speech";

export interface UserEntity {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  modules: AccessibilityModule[];
  fontSize: number;
  contrast: "normal" | "high" | "dark";
  ttsEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}
