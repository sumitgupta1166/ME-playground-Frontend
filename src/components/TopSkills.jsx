import { useEffect, useState } from "react";
import api, { endpoints } from "../api";

export default function TopSkills() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    api.get(`${endpoints.skillsTop}?limit=5`)
      .then(res => setSkills(res.data.data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-2">Top Skills</h2>
      <ul className="space-y-2">
        {skills.map((s, idx) => (
          <li key={idx} className="border p-2 rounded">
            {s.skill} ({s.count})
          </li>
        ))}
      </ul>
    </div>
  );
}
