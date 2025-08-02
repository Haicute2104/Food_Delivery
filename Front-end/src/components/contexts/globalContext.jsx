import { createContext, useContext, useState } from "react";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [reloadFlag, setReloadFlag] = useState(false);

  const triggerReload = () => {
    setReloadFlag(prev => !prev); // Toggle lại để useEffect lắng nghe
  };

  return (
    <GlobalContext.Provider value={{ reloadFlag, triggerReload }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => useContext(GlobalContext);
