/**
 * Utility functions for safely managing localStorage
 */
const TOKEN_KEY = "access_token";
const USER_KEY = "user_info";

export const storage = {
  // ✅ Token methods
  setToken: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  getToken: () => (typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null),
  removeToken: () => localStorage.removeItem(TOKEN_KEY),

  // ✅ User info
  setUser: (user: any) => localStorage.setItem(USER_KEY, JSON.stringify(user)),
  getUser: () => {
    if (typeof window === "undefined") return null;
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },
  removeUser: () => localStorage.removeItem(USER_KEY),

  // ✅ Clear all
  clearAll: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
