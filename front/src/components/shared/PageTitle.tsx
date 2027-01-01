type PageTitleProps = {
  title: string;
};

export function PageTitle({ title }: PageTitleProps) {
  return <h1 className="font-bold text-3xl mb-3">{title}</h1>;
}
