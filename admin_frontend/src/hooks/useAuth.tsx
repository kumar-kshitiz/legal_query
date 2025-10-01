export const useAuth = () => {
  const login = (username: string, password: string) => {
    if (username === "admin" && password === "admin123") {
      return { success: true };
    }
    return { success: false, error: "Invalid credentials" };
  };

  const signup = (username: string, email: string, password: string) => {
    if (username && email && password.length >= 6) {
      return { success: true };
    }
    return { success: false, error: "Please fill all fields correctly" };
  };

  return { login, signup };
};