import { getPrograms } from "../../actions/programAction";
import ProgramTestClient from "./ProgramTestClient";

function serializePrograms(programs: Awaited<ReturnType<typeof getPrograms>>) {
  return programs.map((p) => ({
    ...p,
    price: p.price ? Number(p.price) : null,
    discounted_price: p.discounted_price ? Number(p.discounted_price) : null,
    created_at: new Date(p.created_at).toISOString(),
    updated_at: new Date(p.updated_at).toISOString(),
    category: p.category
      ? { ...p.category, created_at: new Date(p.category.created_at).toISOString(), updated_at: new Date(p.category.updated_at).toISOString() }
      : null,
  }));
}

export default async function TestPage() {
  const programs = await getPrograms();
  return <ProgramTestClient initial={serializePrograms(programs)} />;
}
