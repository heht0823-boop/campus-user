import type { User } from "../model";

export interface LoginRes {
  token: string;
  refreshToken?: string;
  user: Pick<User, "id" | "nickname" | "avatar" | "auth_status">;
}

export interface RefreshTokenRes {
  token: string;
}
