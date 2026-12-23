type FormGlobalErrorProps = {
  error?: string;
};

export default function FormGlobalError({ error }: FormGlobalErrorProps) {
  return (
    <p role="alert" className="text-red-500 text-center font-bold">
      {error}
    </p>
  );
}
