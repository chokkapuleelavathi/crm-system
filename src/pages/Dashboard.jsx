import { useCRM } from "../context/CRMContext";

const Dashboard = () => {
  const { customers, leads } = useCRM();

  const totalCustomers = customers.length;
  const totalLeads = leads.length;
  const openLeads = leads.filter((lead) => lead.status === "Open").length;
  const inProgressLeads = leads.filter((lead) => lead.status === "In Progress").length;
  const closedLeads = leads.filter((lead) => lead.status === "Closed").length;

  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-center text-white">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full max-w-6xl">
        {/* Total Customers */}
        <div className="p-6 rounded-lg shadow-md text-center text-white" style={{ backgroundColor: '#4f46e5' }}>
          <h2 className="text-xl font-semibold">Total Customers</h2>
          <p className="text-3xl font-bold mt-2">{totalCustomers}</p>
        </div>

        {/* Total Leads */}
        <div className="p-6 rounded-lg shadow-md text-center text-white" style={{ backgroundColor: '#3b82f6' }}>
          <h2 className="text-xl font-semibold">Total Leads</h2>
          <p className="text-3xl font-bold mt-2">{totalLeads}</p>
        </div>

        {/* Open Leads */}
        <div className="p-6 rounded-lg shadow-md text-center text-white" style={{ backgroundColor: '#10b981' }}>
          <h2 className="text-xl font-semibold">Open Leads</h2>
          <p className="text-3xl font-bold mt-2">{openLeads}</p>
        </div>

        {/* In Progress Leads */}
        <div className="p-6 rounded-lg shadow-md text-center text-white" style={{ backgroundColor: '#f59e0b' }}>
          <h2 className="text-xl font-semibold">In Progress</h2>
          <p className="text-3xl font-bold mt-2">{inProgressLeads}</p>
        </div>

        {/* Closed Leads */}
        <div className="p-6 rounded-lg shadow-md text-center text-white" style={{ backgroundColor: '#ef4444' }}>
          <h2 className="text-xl font-semibold">Closed Leads</h2>
          <p className="text-3xl font-bold mt-2">{closedLeads}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
