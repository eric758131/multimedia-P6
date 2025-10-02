import React, { useEffect, useState } from "react";
import { fetchModels, Model } from "../service/nacionalizarService";

const ModeloLista: React.FC = () => {
  const [model, setModel] = useState<Model | null>(null);

  useEffect(() => {
    const getModels = async () => {
      const data = await fetchModels("Eric");
      setModel(data);
    };
    getModels();
  }, []);

  if (!model) return <p className="loading">Cargando...</p>;

  return (
    <div className="card">
      <h2 className="card-title">Resultados para: {model.name}</h2>
      <p className="card-count">Total de registros: {model.count}</p>
      <ul className="list">
        {model.countries.map((c, index) => (
          <li key={index} className="list-item">
            <span className="country">{c.country_id}</span>
            <span className="probability">
              {(c.probability * 100).toFixed(2)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ModeloLista;
