import { useHubs } from "../hub.queries";
import HubCard from "./HubCard";

export default function HubList() {
  const { data: hubs, isPending, isError } = useHubs();

  // const isPending = true;

  // const isError = true;

  console.log(hubs);
  // console.log(isPending);
  // console.log(isError);

  if (isPending) {
    return <div className="">en attente</div>;
  }

  if (isError) {
    console.log(isError);
    return <div className="">erreur</div>;
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {hubs.map((hub) => (
        <HubCard key={hub.id} hub={hub} />
      ))}
    </div>
  );
}
