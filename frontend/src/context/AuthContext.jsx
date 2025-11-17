import { createContext, useContext, useState, useEffect } from "react";
import * as api from "@/api/apiClient";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load stored user
  useEffect(() => {
    const storedUser = localStorage.getItem("eunoia_user");
    const storedToken = localStorage.getItem("eunoia_token");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // REAL SIGNUP
  const signup = async (username, email, password) => {
    const { user, token } = await api.signup({
      username,
      email,
      password,
    });

    localStorage.setItem("eunoia_user", JSON.stringify(user));
    localStorage.setItem("eunoia_token", token);

    setUser(user);

    return user;
  };

  // REAL LOGIN
  const login = async (emailOrUsername, password) => {
    const { user, token } = await api.login({
      emailOrUsername,
      password,
    });

    localStorage.setItem("eunoia_user", JSON.stringify(user));
    localStorage.setItem("eunoia_token", token);

    setUser(user);

    return user;
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("eunoia_user");
    localStorage.removeItem("eunoia_token");
  };

  // Update profile (client only)
  const updateProfile = (data) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("eunoia_user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
