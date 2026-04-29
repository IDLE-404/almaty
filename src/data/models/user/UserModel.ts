import type { AccessibilityModule } from "@/domain/entities/user/UserEntity";

export interface UserModelDTO {
  id: string;
  username: string;
  email: string;
  role: "ADMIN" | "USER" | "SPECIALIST";
  modules: AccessibilityModule[];
  fontSize: number;
  contrast: "normal" | "high" | "dark";
  ttsEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}
