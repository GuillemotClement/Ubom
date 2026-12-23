import type { ReactNode } from "react";
import FormTitle from "./FormTitle";

type FormProps = {
  children: ReactNode;
  onSubmit: () => void;
  title: string;
};

export default function Form({ onSubmit, title, children }: FormProps) {
  return (
    <div className="flex justify-center flex-col items-center py-10 bg-white">
      <form onSubmit={onSubmit} className="w-200">
        <FormTitle title={title} />
        {children}
      </form>
    </div>
  );
}
