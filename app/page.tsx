"use client";
import ScanCard from "@/components/scancard";
import { useState } from "react";


type Scanmode = "lab" | "staging";
interface Scanjob{
  id: string;
  targeturl: string;
  mode: Scanmode;
  status: "pending" | "running" | "completed" | "failed";
}

export default function Page() {

  const [scanjobs, setScanjobs] = useState<Scanjob[]>([]);
  const [targeturl, setTargeturl] = useState<string>("http://localhost:3000/");
  const [mode, setMode] = useState<Scanmode>("lab");
  const [authorized, setAuthorized] = useState<boolean>(false);

  function handleStartScan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!authorized) return;

    const newScanjob: Scanjob = {
      id: Date.now().toString(),
      targeturl,
      mode,
      status: "running",
    };
    setScanjobs([...scanjobs, newScanjob]);
  }
function handleKillSwitch(id: string) {
    setScanjobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === id ? { ...job, status: "failed" } : job
      )
    );
  }
  return (
    <main className="flex min-h-full flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Just A Sample Page</h1>
      <form onSubmit={handleStartScan} className="flex flex-col gap-4 mt-8">
        <input
          type="text"
          value={targeturl}
          onChange={(e) => setTargeturl(e.target.value)}
          placeholder="Enter target URL"
          className="border p-2 rounded"
        />
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as Scanmode)}
          className="border p-2 rounded"
        >
          <option value="lab">Lab</option>
          <option value="staging">Staging</option>
        </select>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={authorized}
            onChange={(e) => setAuthorized(e.target.checked)}
          />
          Authorized
        </label>
        <button
          type="submit"
          disabled={!authorized}
          className={`p-2 rounded ${
            authorized ? "bg-blue-500 text-white" : "bg-gray-300 text-gray-700"
          }`}
        >
          Start Scan
        </button>
      </form>
      <div className="mt-8 w-full max-w-md">
        {scanjobs.map((job) => (
          <ScanCard
            key={job.id}
            scanjob={job}
            onKillSwitch={handleKillSwitch}
          />
        ))}
      </div>
    </main>
  );
}