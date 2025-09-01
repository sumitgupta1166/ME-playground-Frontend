// import { useEffect, useState } from "react";
// import api, { endpoints } from "../api";

// export default function HealthCheck() {
//   const [status, setStatus] = useState(null);

//   useEffect(() => {
//     api.get(endpoints.health)
//       .then(res => setStatus(res.data))
//       .catch(() => setStatus({ message: "API not reachable" }));
//   }, []);

//   return (
//     <div className="p-4 bg-white rounded-lg shadow">
//       <h2 className="text-xl font-semibold mb-2">Health Check</h2>
//       {status ? (
//         <pre>{JSON.stringify(status, null, 2)}</pre>
//       ) : (
//         <p>Loading...</p>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api, { endpoints } from "../api";

export default function HealthCheck() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(endpoints.health)
      .then(res => setStatus(res.data))
      .catch(() => setStatus({ message: "API not reachable" }))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">⚡ Health Check</h2>
      {loading ? (
        <div className="flex justify-center">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      ) : (
        <pre className="bg-gray-100 p-3 rounded text-sm text-gray-700 overflow-x-auto">
          {JSON.stringify(status, null, 2)}
        </pre>
      )}
    </div>
  );
}

