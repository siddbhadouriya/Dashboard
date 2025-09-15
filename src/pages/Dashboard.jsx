import {useState } from 'react';

import useFetch from '../hooks/useFetch';
import ContractTable from '../components/ContractTable';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import Loader from '../components/Loader';
import UploadModal from '../components/UploadModal';

const Dashboard = () => {
  const { data, loading, error } = useFetch('/contracts.json');
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <div className="p-4 flex-1 overflow-auto">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Contracts</h1>
            <button onClick={() => setShowUpload(!showUpload)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Upload Files
            </button>
          </div>
          {showUpload && <UploadModal />}
          {loading && <Loader />}
          {error && <div className="text-red-500">{error}</div>}
          {data && <ContractTable contracts={data} />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
