import React, { createContext, useContext, useState } from "react";


const AddressContext = createContext(undefined);

export const AddressProvider = ({ children }) => {
  const [rows, setRows] = useState([]);
  const [selectedIp, setSelectedIp] = useState(null);

  return (
    <AddressContext.Provider value={{ rows, setRows, selectedIp, setSelectedIp }}>
      {children}
    </AddressContext.Provider>
  );
};

export const useAddressContext = () => {
  const context = useContext(AddressContext);
  if (!context) {
    throw new Error("useAddressContext debe usarse dentro de AddressProvider");
  }
  return context;
};
