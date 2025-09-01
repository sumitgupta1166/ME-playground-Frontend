import { useState } from "react";
import api, { endpoints } from "../api";

export default function ProjectBySkill() {
  const [skill, setSkill] = useState("");
  const [projects, setProjects] = useState([]);

  const handleSearch = async () => {
    try {
      const res = await api.get(`${endpoints.projects}?skill=${skill}`);
      setProjects(res.data.data);
    } catch {
      setProjects([]);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-2">Projects by Skill</h2>
      <div className="flex gap-2">
        <input className="flex-1 p-2 border rounded"
          placeholder="Enter skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleSearch}>
          Search
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        {projects.map((proj, idx) => (
          <li key={idx} className="border p-2 rounded">
            <strong>{proj.owner}</strong>: {proj.project.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
