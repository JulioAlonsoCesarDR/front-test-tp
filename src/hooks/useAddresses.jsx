import { useState, useEffect, useCallback } from "react";
import { useAddressContext } from "../context/AddressContext";

export function useGetAddresses() {
  const { rows, setRows } = useAddressContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAddresses = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api-test-tp.onrender.com/api/address");
      if (!res.ok) {
        throw new Error("Error al obtener direcciones");
      }
      const data = await res.json();
      setRows(data.data); // guardamos en context
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  return { rows, loading, error, reload: fetchAddresses };

}

