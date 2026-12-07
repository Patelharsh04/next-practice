export type Scanmode = "lab" | "staging";
export interface Scanjob {
  id: string;
  targeturl: string;
  mode: Scanmode;
  status: "pending" | "running" | "completed" | "failed";
}