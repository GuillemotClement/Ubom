type HubAdressRowProps = {
  label: string;
  value: string;
};

export function HubAdressRow({ label, value }: HubAdressRowProps) {
  return (
    <div className="flex gap-x-5">
      <p className="font-bold">{label}</p>
      <p>{value}</p>
    </div>
  );
}
