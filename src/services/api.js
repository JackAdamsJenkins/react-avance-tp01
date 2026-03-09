const API_URL = "https://jsonplaceholder.typicode.com";

export const api = {
    async getUsers(signal) {
        const res = await fetch(`${API_URL}/users`, { signal })
        if(!res.ok) throw new Error("Erreur récupération users");
        return res.json()
    },
    async getUser(id, signal) {
        const res = await fetch(`${API_URL}/users/${id}`, { signal })
        if(!res.ok) throw new Error("Erreur récupération users");
        return res.json()
    },
     async getPostsByUser(userId, signal) {
        const res = await fetch(`${API_URL}/posts?userId=${userId}`, { signal })
        if(!res.ok) throw new Error("Erreur récupération users");
        return res.json()
    }
}