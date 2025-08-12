import { createContext, useContext, useEffect, useState } from "react";
import { getClientLogout, getInfoUser } from "../services/Client/authService";

const ClientContext = createContext(null);

export const ClientProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("tokenUser");
    if (!token) return;

    const fetchData = async () => {
      const result = await getInfoUser();
      if (result.code === 200) {
        setUser(result.user);
      }
    };

    fetchData();
  }, []);

  const login = (user) => {
    setUser(user);
  };

  const logout = async () => {
    await getClientLogout();
    setUser(null);
    localStorage.removeItem("tokenUser");
  };

  return (
    <ClientContext.Provider value={{ user, login, logout }}>
      {children}
    </ClientContext.Provider>
  );
};

export const useClient = () => useContext(ClientContext);
