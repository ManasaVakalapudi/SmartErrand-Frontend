import React, { useEffect, useState } from "react";
import backendConnection from "@/lib/backendConnection";
interface ErrandType {
  _id: string;
  [key: string]: any;
}
const useCustomerErrands = () => {
  const [customerErrands, setCustomerErrands] = useState<ErrandType[]>([]);
  useEffect(() => {
    // Fetch customer errands from the backend API
    const fetchCustomerErrands = async () => {
      try {
        const response = await backendConnection.get("/errands/getMyErrands");
        setCustomerErrands(response.data.errands);
      } catch (error) {
        console.error("Error fetching customer errands:", error);
      }
    };
    fetchCustomerErrands();
  }, []);
  return customerErrands;
};
export default useCustomerErrands;
