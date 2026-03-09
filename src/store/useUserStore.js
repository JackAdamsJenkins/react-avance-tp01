import { create } from "zustand";

export const useUserStore = create((set) => ({
    selectedUserId: null,
    usersCache: {},
    postsCache: {},
    setSelectedUserId: (id) => set({ selectedUserId: id}),
    cacheUser: (user) => set((state) => ({
        usersCache: { ...state.usersCache, [user.id]: user}
    })),
    cachePosts: (userId, posts) => set((state) => ({
        postsCache: { ...state.postsCache, [userId]: posts}
    })),
}))