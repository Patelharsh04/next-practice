import {Scanjob} from "@/types/scan";
interface ScanCardProps {
  scanjob: Scanjob;
  onKillSwitch: (id: string) => void;
}

export default function ScanCard({ scanjob, onKillSwitch }: ScanCardProps) {
  return (
    <div className="border p-4 rounded shadow-md w-full max-w-md">
      <h2 className="text-xl font-semibold mb-2">Scan Job ID: {scanjob.id}</h2>
      <p>Target URL: {scanjob.targeturl}</p>
      <p>Mode: {scanjob.mode}</p>
      <p>Status: {scanjob.status}</p>
      {scanjob.status === "running" && (
        <button
          onClick={() => onKillSwitch(scanjob.id)}
          className="mt-2 bg-red-500 text-white px-4 py-2 rounded"
        >
          Kill Switch
        </button>
      )}
    </div>
  );
}