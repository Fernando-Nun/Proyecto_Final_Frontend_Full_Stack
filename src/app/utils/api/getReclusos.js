import { apiFetch } from "@/lib/api";

export async function getReclusos(page = 1, limit = 5) {
  return apiFetch(`/reclusos?page=${page}&limit=${limit}`);
}

export async function getAllReclusos() {
  return apiFetch("/reclusos/all");
}

export async function getReclusoById(id) {
  return apiFetch(`/reclusos/${id}`);
}

export async function createRecluso(data) {
  return apiFetch("/reclusos", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateRecluso(id, data) {
  return apiFetch(`/reclusos/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteRecluso(id) {
  return apiFetch(`/reclusos/${id}`, {
    method: "DELETE",
  });
}

export async function searchReclusos(query) {
  return apiFetch(`/reclusos/search?q=${encodeURIComponent(query)}`);
}