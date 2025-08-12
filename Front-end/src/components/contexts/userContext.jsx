import { createContext, useContext, useEffect, useState } from "react";
import { getInfoAdmin } from "../services/Admin/accountService";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [permissions, setPermissions] = useState([]);

  // Load từ API (nếu đã login)
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("tokenUser");
      if (!token) return;

      const result = await getInfoAdmin();
      if (result.code === 200) {
        setUser(result.user);
        setRole(result.role);
        setPermissions(result.role?.permissions || []);
      }
    };
    fetchData();
  }, []);
 
  // Hàm cập nhật sau khi login
  const login = (user, role) => {
    localStorage.setItem("role", "admin")
    setUser(user);
    setRole(role);
    setPermissions(role?.permissions || []);
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    setPermissions([]);
    localStorage.removeItem("tokenUser");
    localStorage.removeItem("user");
    localStorage.removeItem("role")
  };

  return (
    <UserContext.Provider value={{ user, role, permissions, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);