import type { ReactNode } from 'react';
import HeaderDescription from './HeaderDescription';

type HeaderPageProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export default function HeaderPage({
  title,
  description,
  children,
}: HeaderPageProps) {
  return (
    <div className="flex justify-between items-center mb-10">
      <HeaderDescription title={title} description={description} />

      {children && children}
    </div>
  );
}
