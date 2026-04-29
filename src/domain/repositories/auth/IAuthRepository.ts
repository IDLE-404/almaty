import type { UserEntity, AccessibilityModule } from "@/domain/entities/user/UserEntity";

export interface IAuthRepository {
  checkUser(): Promise<UserEntity | null>;
  login(identifier: string, password: string): Promise<UserEntity>;
  register(name: string, email: string, password: string): Promise<UserEntity>;
  updateModules(modules: AccessibilityModule[]): Promise<UserEntity>;
  updateAccessibility(settings: Partial<Pick<UserEntity, "fontSize" | "contrast" | "ttsEnabled">>): Promise<UserEntity>;
  logout(): Promise<void>;
  hasRole(role: UserEntity["role"]): boolean;
}
