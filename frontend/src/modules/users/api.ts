import { api } from "../../shared/api/baseApi";
import { User } from "./types";

export async function getUsers(q = "", page = 1, limit = 8): Promise<{ items: User[], total: number, page: number, total_pages: number }> {
  const { data } = await api.get("/users", { params: { q, page, limit } });
  return data;
}

export async function createUser(data: any): Promise<User> {
  const { data: res } = await api.post("/users", data);
  return res;
}

export async function updateUser(id: number, data: any): Promise<User> {
  const { data: res } = await api.patch(`/users/${id}`, data);
  return res;
}

export async function deleteUser(id: number): Promise<void> {
  await api.delete(`/users/${id}`);
}

export async function toggleUserBlock(id: number, is_blocked: boolean): Promise<User> {
  const { data: res } = await api.patch(`/users/${id}`, { is_blocked });
  return res;
}
