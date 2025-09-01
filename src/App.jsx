import { useState } from "react";
import HealthCheck from "./components/HealthCheck";
import ProfileForm from "./components/ProfileForm";
import ProfileSearch from "./components/ProfileSearch";
import ProfileList from "./components/ProfileList";
import ProjectBySkill from "./components/ProjectBySkill";
import TopSkills from "./components/TopSkills";
import SearchProfiles from "./components/SearchProfiles";

export default function App() {
  const [activeTab, setActiveTab] = useState("health");

  const tabs = [
    { key: "health", label: "Health" },
    { key: "create", label: "Create/Update Profile" },
    { key: "searchProfile", label: "Get Profile by Email" },
    { key: "listProfiles", label: "List Profiles" },
    { key: "search", label: "Search Profiles" },
    { key: "projects", label: "Projects by Skill" },
    { key: "skills", label: "Top Skills" }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Me API Playground</h1>

      <div className="flex justify-center gap-3 flex-wrap mb-6">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg shadow transition ${
              activeTab === tab.key ? "bg-blue-600 text-white" : "bg-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        {activeTab === "health" && <HealthCheck />}
        {activeTab === "create" && <ProfileForm />}
        {activeTab === "searchProfile" && <ProfileSearch />}
        {activeTab === "listProfiles" && <ProfileList />}
        {activeTab === "search" && <SearchProfiles />}
        {activeTab === "projects" && <ProjectBySkill />}
        {activeTab === "skills" && <TopSkills />}
      </div>
    </div>
  );
}
