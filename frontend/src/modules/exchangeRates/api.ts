import { api } from "../../shared/api/baseApi";

export async function getUsdRate(): Promise<{ rate: number; scale: number; date: string }> {
  const { data } = await api.get("/exchange-rates/usd-rate");
  return data;
}
