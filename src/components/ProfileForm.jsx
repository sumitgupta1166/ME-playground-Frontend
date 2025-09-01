// // import { useState } from "react";
// // import api, { endpoints } from "../api";

// // export default function ProfileForm() {
// //   const [form, setForm] = useState({ name: "", email: "", education: "", skills: "" });
// //   const [response, setResponse] = useState(null);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       const payload = { ...form, skills: form.skills.split(",").map(s => s.trim()) };
// //       const res = await api.post(endpoints.profile, payload);
// //       setResponse(res.data);
// //     } catch (err) {
// //       setResponse({ message: err.message });
// //     }
// //   };

// //   return (
// //     <div className="p-4 bg-white rounded-lg shadow">
// //       <h2 className="text-xl font-semibold mb-2">Create/Update Profile</h2>
// //       <form className="space-y-3" onSubmit={handleSubmit}>
// //         <input className="w-full p-2 border rounded"
// //           placeholder="Name"
// //           value={form.name}
// //           onChange={(e) => setForm({ ...form, name: e.target.value })}
// //         />
// //         <input className="w-full p-2 border rounded"
// //           placeholder="Email"
// //           value={form.email}
// //           onChange={(e) => setForm({ ...form, email: e.target.value })}
// //         />
// //         <input className="w-full p-2 border rounded"
// //           placeholder="Education"
// //           value={form.education}
// //           onChange={(e) => setForm({ ...form, education: e.target.value })}
// //         />
// //         <input className="w-full p-2 border rounded"
// //           placeholder="Skills (comma-separated)"
// //           value={form.skills}
// //           onChange={(e) => setForm({ ...form, skills: e.target.value })}
// //         />
// //         <button className="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
// //       </form>
// //       {response && <pre className="mt-4">{JSON.stringify(response, null, 2)}</pre>}
// //     </div>
// //   );
// // }


// import { useState } from "react";
// import api, { endpoints } from "../api";

// export default function ProfileForm() {
//   const [form, setForm] = useState({ name: "", email: "", education: "", skills: "" });
//   const [response, setResponse] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const payload = { ...form, skills: form.skills.split(",").map(s => s.trim()) };
//       const res = await api.post(endpoints.profile, payload);
//       setResponse(res.data);
//     } catch (err) {
//       setResponse({ message: err.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
//       <h2 className="text-2xl font-bold text-blue-700 mb-4">📝 Create / Update Profile</h2>
//       <form className="space-y-4" onSubmit={handleSubmit}>
//         <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" placeholder="Name"
//           value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
//         <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" placeholder="Email"
//           value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
//         <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" placeholder="Education"
//           value={form.education} onChange={(e) => setForm({ ...form, education: e.target.value })} />
//         <input className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" placeholder="Skills (comma-separated)"
//           value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />

//         <button className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 disabled:opacity-50"
//           type="submit" disabled={loading}>
//           {loading ? "Saving..." : "Save Profile"}
//         </button>
//       </form>

//       {response && (
//         <div className="mt-4 p-3 bg-gray-100 rounded text-sm text-gray-700">
//           <pre>{JSON.stringify(response, null, 2)}</pre>
//         </div>
//       )}
//     </div>
//   );
// }


import { useState } from "react";
import api, { endpoints } from "../api";

export default function ProfileForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    education: "",
    skills: "",
    projects: [{ title: "", description: "", links: { github: "", linkedin: "", portfolio: "" } }],
  });
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleProjectChange = (index, field, value) => {
    const updatedProjects = [...form.projects];
    updatedProjects[index][field] = value;
    setForm({ ...form, projects: updatedProjects });
  };

  const handleProjectLinkChange = (index, field, value) => {
    const updatedProjects = [...form.projects];
    updatedProjects[index].links[field] = value;
    setForm({ ...form, projects: updatedProjects });
  };

  const addProject = () => {
    setForm({
      ...form,
      projects: [...form.projects, { title: "", description: "", links: { github: "", linkedin: "", portfolio: "" } }],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      };
      const res = await api.post(endpoints.profile, payload);
      setResponse(res.data);
    } catch (err) {
      setResponse({ message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">📝 Create / Update Profile</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Basic fields */}
        <input className="w-full p-3 border rounded-lg" placeholder="Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="w-full p-3 border rounded-lg" placeholder="Email"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full p-3 border rounded-lg" placeholder="Education"
          value={form.education} onChange={(e) => setForm({ ...form, education: e.target.value })} />
        <input className="w-full p-3 border rounded-lg" placeholder="Skills (comma-separated)"
          value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />

        {/* Projects */}
        <h3 className="text-lg font-semibold">📂 Projects</h3>
        {form.projects.map((project, index) => (
          <div key={index} className="border rounded-lg p-4 bg-gray-50 space-y-2 mb-4">
            <input className="w-full p-2 border rounded" placeholder="Project Title"
              value={project.title} onChange={(e) => handleProjectChange(index, "title", e.target.value)} />
            <textarea className="w-full p-2 border rounded" placeholder="Description"
              value={project.description} onChange={(e) => handleProjectChange(index, "description", e.target.value)} />
            <input className="w-full p-2 border rounded" placeholder="GitHub Link"
              value={project.links.github} onChange={(e) => handleProjectLinkChange(index, "github", e.target.value)} />
            <input className="w-full p-2 border rounded" placeholder="LinkedIn Link"
              value={project.links.linkedin} onChange={(e) => handleProjectLinkChange(index, "linkedin", e.target.value)} />
            <input className="w-full p-2 border rounded" placeholder="Portfolio Link"
              value={project.links.portfolio} onChange={(e) => handleProjectLinkChange(index, "portfolio", e.target.value)} />
          </div>
        ))}

        <button type="button" onClick={addProject}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          ➕ Add Another Project
        </button>

        <button type="submit"
          className="block w-full mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          disabled={loading}>
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>

      {response && (
        <div className="mt-4 p-3 bg-gray-100 rounded">
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

