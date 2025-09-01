import { useState } from "react";
import api, { endpoints } from "../api";

export default function SearchProfiles() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    try {
      const res = await api.get(`${endpoints.search}?q=${query}`);
      setResults(res.data.data);
    } catch {
      setResults([]);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-2">Search Profiles</h2>
      <div className="flex gap-2">
        <input className="flex-1 p-2 border rounded"
          placeholder="Search by name, project, education..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleSearch}>
          Search
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        {results.map((r, idx) => (
          <li key={idx} className="border p-2 rounded">
            <strong>{r.name}</strong> - {r.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
