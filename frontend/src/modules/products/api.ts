import { api } from "../../shared/api/baseApi";
import { Product } from "./types";

export async function getProducts(q = "", page = 1, limit = 8): Promise<{ items: Product[], total: number, page: number, total_pages: number }> {
  const { data } = await api.get("/products", { params: { q, page, limit } });
  return data;
}

export async function createProduct(data: any): Promise<Product> {
  const { data: res } = await api.post("/products", data);
  return res;
}

export async function updateProduct(id: number, data: any): Promise<Product> {
  const { data: res } = await api.patch(`/products/${id}`, data);
  return res;
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/products/${id}`);
}
