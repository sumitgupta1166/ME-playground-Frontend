// import { useEffect, useState } from "react";
// import api, { endpoints } from "../api";

// export default function ProfileList() {
//   const [profiles, setProfiles] = useState([]);

//   useEffect(() => {
//     api.get(`${endpoints.profileList}?page=1&limit=10`)
//       .then(res => setProfiles(res.data.data.data))
//       .catch(console.error);
//   }, []);

//   return (
//     <div className="p-4 bg-white rounded-lg shadow">
//       <h2 className="text-xl font-semibold mb-2">Profiles</h2>
//       <ul className="space-y-2">
//         {profiles.map((p, idx) => (
//           <li key={idx} className="border p-2 rounded">
//             <strong>{p.name}</strong> - {p.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import api, { endpoints } from "../api";

export default function ProfileList() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`${endpoints.profileList}?page=1&limit=6`)
      .then(res => setProfiles(res.data.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">👥 Profiles</h2>
      {loading ? (
        <div className="flex justify-center">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {profiles.map((p, idx) => (
            <div key={idx} className="border rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition">
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="text-gray-600">{p.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
