type AdressRowProps = {
  label: string;
  value: string;
};

export default function AdressRow({ label, value }: AdressRowProps) {
  return (
    <div className="flex gap-x-5">
      <p className="font-bold">{label}</p>
      <p>{value}</p>
    </div>
  );
}
