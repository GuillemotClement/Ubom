type HeaderDescriptionProps = {
  title: string;
  description: string;
};

export default function HeaderDescription({
  title,
  description,
}: HeaderDescriptionProps) {
  return (
    <div className="">
      <h1 className="text-3xl font-bold mb-1">{title}</h1>
      <p className="text-gray-400 italic">{description}</p>
    </div>
  );
}
