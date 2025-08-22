import { createContext, useContext, useState, useEffect } from "react";

const CRMContext = createContext();

export const CRMProvider = ({ children }) => {
  // ✅ Load from localStorage (if available)
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem("customers");
    return saved ? JSON.parse(saved) : [];
  });

  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem("leads");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save to localStorage whenever customers change
  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  // ✅ Save to localStorage whenever leads change
  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  // 👉 Add Customer
  const addCustomer = (customer) => {
    setCustomers((prev) => [...prev, customer]);
  };

  // 👉 Update Customer
  const updateCustomer = (id, updatedData) => {
    setCustomers((prev) =>
      prev.map((cust) => (cust.id === id ? { ...cust, ...updatedData } : cust))
    );
  };

  // 👉 Delete Customer
  const deleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((cust) => cust.id !== id));
  };

  // 👉 Add Lead
  const addLead = (lead) => {
    setLeads((prev) => [...prev, lead]);
  };

  // 👉 Update Lead
  const updateLead = (id, updatedData) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, ...updatedData } : lead))
    );
  };

  // 👉 Delete Lead
  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  };

  return (
    <CRMContext.Provider
      value={{
        customers,
        leads,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addLead,
        updateLead,
        deleteLead,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => useContext(CRMContext);
