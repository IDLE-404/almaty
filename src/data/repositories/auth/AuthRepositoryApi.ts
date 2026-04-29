import type { IAuthRepository } from "@/domain/repositories/auth/IAuthRepository";
import type { UserModelDTO } from "@/data/models/user/UserModel";
import type { UserEntity, AccessibilityModule } from "@/domain/entities/user/UserEntity";
import { mapUserDTOToEntity } from "@/data/mapper/auth/AuthMapper";

const STORAGE_KEY = "incluhub_user";

export class AuthRepositoryApi implements IAuthRepository {
  private getStoredUser(): UserModelDTO | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  async checkUser(): Promise<UserEntity | null> {
    const stored = this.getStoredUser();
    if (!stored) return null;
    return mapUserDTOToEntity(stored);
  }

  async login(identifier: string, _password: string): Promise<UserEntity> {
    const dto: UserModelDTO = {
      id: "mock-1",
      username: identifier,
      email: `${identifier}@incluhub.app`,
      role: "USER",
      modules: [],
      fontSize: 16,
      contrast: "normal",
      ttsEnabled: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dto));
    return mapUserDTOToEntity(dto);
  }

  async register(name: string, email: string, _password: string): Promise<UserEntity> {
    const dto: UserModelDTO = {
      id: `mock-${Date.now()}`,
      username: name,
      email,
      role: "USER",
      modules: [],
      fontSize: 16,
      contrast: "normal",
      ttsEnabled: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dto));
    return mapUserDTOToEntity(dto);
  }

  async updateModules(modules: AccessibilityModule[]): Promise<UserEntity> {
    const stored = this.getStoredUser();
    if (!stored) throw new Error("Not authenticated");
    const updated = { ...stored, modules, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return mapUserDTOToEntity(updated);
  }

  async updateAccessibility(settings: Partial<Pick<UserModelDTO, "fontSize" | "contrast" | "ttsEnabled">>): Promise<UserEntity> {
    const stored = this.getStoredUser();
    if (!stored) throw new Error("Not authenticated");
    const updated = { ...stored, ...settings, updatedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return mapUserDTOToEntity(updated);
  }

  async logout(): Promise<void> {
    localStorage.removeItem(STORAGE_KEY);
  }

  hasRole(role: string): boolean {
    return this.getStoredUser()?.role === role;
  }
}
