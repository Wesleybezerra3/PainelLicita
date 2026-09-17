import { createContext, useState, useEffect, useRef } from "react";

export const UserContext = createContext();

export const AppProvider = ({ children }) => {
  const [templateSelect, setTemplateSelect] = useState(1)
  useEffect(()=>{
    console.log(templateSelect)
},[templateSelect])
  return (
    <UserContext.Provider
      value={{
        templateSelect,
        setTemplateSelect
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
