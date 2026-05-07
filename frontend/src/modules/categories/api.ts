import { api } from "../../shared/api/baseApi";
import { Category } from "./types";

export async function getCategories(q = "", page = 1, limit = 8): Promise<{ items: Category[], total: number, page: number, total_pages: number }> {
  const { data } = await api.get("/categories", { params: { q, page, limit } });
  return data;
}

export async function createCategory(data: any): Promise<Category> {
  const { data: res } = await api.post("/categories", data);
  return res;
}

export async function updateCategory(id: number, data: any): Promise<Category> {
  const { data: res } = await api.put(`/categories/${id}`, data);
  return res;
}

export async function deleteCategory(id: number): Promise<void> {
  await api.delete(`/categories/${id}`);
}
