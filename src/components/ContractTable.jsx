import { useState } from 'react';
import { Link } from 'react-router-dom';

const ContractTable = ({ contracts }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [riskFilter, setRiskFilter] = useState('');

  const filtered = contracts.filter(contract => {
    return (
      (contract.name.toLowerCase().includes(search.toLowerCase()) ||
      contract.parties.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter ? contract.status === statusFilter : true) &&
      (riskFilter ? contract.risk === riskFilter : true)
    );
  });

  return (
    <div>
      <div className="flex space-x-2 mb-4">
        <input type="text" placeholder="Search..." className="border px-2 py-1 rounded" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="border px-2 py-1 rounded" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Expired">Expired</option>
          <option value="Renewal Due">Renewal Due</option>
        </select>
        <select className="border px-2 py-1 rounded" value={riskFilter} onChange={e => setRiskFilter(e.target.value)}>
          <option value="">All Risk</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 p-2">Contract Name</th>
            <th className="border border-gray-300 p-2">Parties</th>
            <th className="border border-gray-300 p-2">Expiry Date</th>
            <th className="border border-gray-300 p-2">Status</th>
            <th className="border border-gray-300 p-2">Risk Score</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? filtered.map(contract => (
            <tr key={contract.id} className="hover:bg-gray-100">
              <td className="border border-gray-300 p-2">
                <Link to={`/contracts/${contract.id}`} className="text-blue-600 hover:underline">
                  {contract.name}
                </Link>
              </td>
              <td className="border border-gray-300 p-2">{contract.parties}</td>
              <td className="border border-gray-300 p-2">{contract.expiry}</td>
              <td className="border border-gray-300 p-2">{contract.status}</td>
              <td className="border border-gray-300 p-2">{contract.risk}</td>
            </tr>
          )) : (
            <tr>
              <td colSpan="5" className="text-center p-4">No contracts found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ContractTable;
