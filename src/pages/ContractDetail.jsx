import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getContractById } from '../api/contracts';
import Loader from '../components/Loader';

const ContractDetail = () => {
  const { id } = useParams();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getContractById(id).then(data => {
      setContract({
        ...data,
        clauses: [
          { title: "Termination", summary: "90 days notice period.", confidence: 0.82 },
          { title: "Liability Cap", summary: "12 months’ fees limit.", confidence: 0.87 }
        ],
        insights: [
          { risk: "High", message: "Liability cap excludes data breach costs." },
          { risk: "Medium", message: "Renewal auto-renews unless cancelled 60 days before expiry." }
        ],
        evidence: [
          { source: "Section 12.2", snippet: "Total liability limited to 12 months’ fees.", relevance: 0.91 }
        ]
      });
      setLoading(false);
    });
  }, [id]);

  if(loading) return <Loader />;
  if(!contract) return <div className="p-4">Contract not found</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">{contract.name}</h2>
      <div className="mb-4">
        <p><strong>Parties:</strong> {contract.parties}</p>
        <p><strong>Start:</strong> {contract.start || "2023-01-01"}</p>
        <p><strong>Expiry:</strong> {contract.expiry}</p>
        <p><strong>Status:</strong> {contract.status}</p>
        <p><strong>Risk Score:</strong> {contract.risk}</p>
      </div>
      <div className="mb-4">
        <h3 className="font-semibold">Clauses</h3>
        <div className="space-y-2">
          {contract.clauses.map((clause, index) => (
            <div key={index} className="border p-2 rounded">
              <h4 className="font-bold">{clause.title}</h4>
              <p>{clause.summary}</p>
              <p>Confidence: {(clause.confidence * 100).toFixed(1)}%</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mb-4">
        <h3 className="font-semibold">Insights</h3>
        <div className="space-y-2">
          {contract.insights.map((insight, index) => (
            <div key={index} className="border p-2 rounded">
              <p><strong>{insight.risk} Risk:</strong> {insight.message}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold">Evidence</h3>
        <div className="space-y-2">
          {contract.evidence.map((evi, index) => (
            <div key={index} className="border p-2 rounded">
              <p><strong>{evi.source}</strong>: {evi.snippet}</p>
              <p>Relevance: {(evi.relevance * 100).toFixed(1)}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContractDetail;
