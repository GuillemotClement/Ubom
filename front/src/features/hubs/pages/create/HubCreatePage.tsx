import FormHub from "../../components/FormHub";

export default function HubCreatePage() {
  return (
    <div className="flex justify-center flex-col items-center bg-white rounded-3xl py-10">
      <div className="">
        <h1 className="text-center font-bold text-3xl mb-3">Créer un foyer</h1>
        <p>Tu sera automatiquement le propriétaire de ce foyer</p>
      </div>

      <FormHub />
    </div>
  );
}
