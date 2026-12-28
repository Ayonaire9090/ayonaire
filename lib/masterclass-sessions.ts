import fs from "node:fs";
import path from "node:path";

/** One free masterclass or Build Lab. Edited in public/site/masterclasses/sessions.json. */
export type MasterclassSession = {
  slug: string;
  kind: "masterclass" | "workshop";
  status: "upcoming" | "past";
  title: string;
  date: string | null;
  length: string;
  topic: string;
  level: string;
  instructor: string;
  role: string;
  register: string;
};

export function getMasterclassSessions(): MasterclassSession[] {
  const file = path.join(process.cwd(), "public/site/masterclasses/sessions.json");
  return JSON.parse(fs.readFileSync(file, "utf8")).sessions;
}
