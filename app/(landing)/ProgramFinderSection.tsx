import ProgramFinder from "./_ui/ProgramFinder";
import { getProgramFinderData } from "@/app/(landing)/_actions/programs";

export default async function ProgramFinderSection() {
  const data = await getProgramFinderData();

  return <ProgramFinder {...data} />;
}
