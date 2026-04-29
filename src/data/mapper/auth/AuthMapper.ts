import type { UserModelDTO } from "@/data/models/user/UserModel";
import type { UserEntity } from "@/domain/entities/user/UserEntity";

export const mapUserDTOToEntity = (dto: UserModelDTO): UserEntity => ({
  id: dto.id,
  username: dto.username,
  email: dto.email,
  role: dto.role,
  modules: dto.modules ?? [],
  fontSize: dto.fontSize ?? 16,
  contrast: dto.contrast ?? "normal",
  ttsEnabled: dto.ttsEnabled ?? false,
  createdAt: new Date(dto.createdAt),
  updatedAt: new Date(dto.updatedAt),
});
