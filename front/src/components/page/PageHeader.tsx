import type { ReactNode } from 'react';
import { HeaderDescription } from './HeaderDescription';

type PageHeaderProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-10">
      <HeaderDescription title={title} description={description} />

      {children && children}
    </div>
  );
}
