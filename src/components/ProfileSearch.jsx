import { useState } from "react";
import api, { endpoints } from "../api";

export default function ProfileSearch() {
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState(null);

  const handleSearch = async () => {
    try {
      const res = await api.get(`${endpoints.profile}?email=${email}`);
      setProfile(res.data);
    } catch (err) {
      setProfile({ message: err.message });
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-2">Get Profile by Email</h2>
      <div className="flex gap-2">
        <input className="flex-1 p-2 border rounded"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleSearch}>
          Search
        </button>
      </div>
      {profile && <pre className="mt-4">{JSON.stringify(profile, null, 2)}</pre>}
    </div>
  );
}
