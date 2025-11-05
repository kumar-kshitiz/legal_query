export const useAuth = () => {
  const login = async (email: string, password: string) => {
    try{
    const response = await fetch(import.meta.env.VITE_API_URL + "/auth/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.message || `Login failed with status: ${response.status}`
      );
    }
     const data=await response.json();
     if(data.token){
      localStorage.setItem('token',data.token);
     }
     return data;

    } catch (error) {
        console.error("Login attempt failed:", error);
        throw error;
    }
  };

  const signup = async (username: string, email: string, password: string) => {
   try{
    const response = await fetch(import.meta.env.VITE_API_URL + "/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.message || `signup failed with status: ${response.status}`
      );
    }

     const data=await response.json();
      if(data.token){
      localStorage.setItem('token',data.token);
     }
     return data;

    } catch (error) {
        console.error("Login attempt failed:", error);
        throw error;
    }
};

return {login,signup};
}
