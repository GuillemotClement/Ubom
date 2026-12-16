import { Link, useParams } from "react-router";
import { useHubDetail } from "../hub.queries";
import Badge from "@/components/shared/Badge";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";
import { firstLetterUppercase } from "@/helpers/utils";

export default function HubDetailPage() {
  const { id } = useParams();

  const { data: hub, isPending, isError } = useHubDetail(id);

  if (isError) {
    console.log(isError);
    return <div className="">Error serveur</div>;
  }

  if (isPending) {
    return <div className="">Chargement des données</div>;
  }

  if (!hub) {
    return <div className="">Aucune données</div>;
  }

  console.log(hub);
  return (
    <div className="">
      {/* HEADER */}
      <div className="flex justify-between border bg-white p-5 items-center">
        <div className="flex items-center">
          {/* TODO: corriger la fonction pour passer la premiere lettre en majuscule */}
          <Badge text={firstLetterUppercase(hub.name)} />

          <div className="ms-5">
            <h1 className="text-3xl font-bold mb-2">{hub.name}</h1>
            <p>
              {hub.role} - {hub.isOwner ? "Propriétaire" : ""}{" "}
              {hub.isPrincipal ? " - Principale" : "- Secondaire"}
            </p>
          </div>
        </div>

        <Button>
          <Pencil />
          <Link to="">Modifier</Link>
        </Button>
      </div>

      {/* MAIN body */}
      <div className="border border-red flex gap-x-10">
        {/* ADRESSE */}
        <div className="border border-gray-500 bg-white w-70">
          <h2>Adresse</h2>
          <div className="flex justify-between">
            <p>Rue</p>
            <p>{hub.street}</p>
          </div>
        </div>

        {/* MEMBER */}
        <div className="flex-1 border border-blue-200 bg-white">
          <h2>Membres</h2>
        </div>
      </div>

      {/* FOOTER */}
      <div className="border border-red-500 bg-white">
        <h3>Supprimer le foyer</h3>
        <div className="flex justify-between">
          <p className="flex-1">
            Réserver au propriétaire. Si le foyer compte plusieurs membres, il
            est nécessaire de désigner un succèsseur avant de pouvoir supprimer
            le foyer
          </p>

          <Button variant={"destructive"} className="flex-1">
            Supprimer
          </Button>
        </div>
      </div>
    </div>
  );
}
