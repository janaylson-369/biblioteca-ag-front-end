export const VITE_API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function apiFetch(path, options) {
    const baseURL = `${VITE_API_URL.replace(/\/+$/, "")}/`;
    const endpoint = new URL(path.replace(/^\/+/, ""), baseURL);
    const response = await fetch(endpoint, options);

    if (!response.ok) {
        throw new Error(`Erro na API (${response.status}): ${response.statusText}`);
    }

    return response;
}