import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import type { ComponentProps } from 'react';

const stateIconVariants = cva(
  'size-16 rounded-xl flex items-center justify-center',
  {
    variants: {
      variant: {
        'no-border': 'bg-card',
        default: 'bg-card border',
        destructive: 'border border-red-500 bg-red-50 text-red-500',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

type StateIconProps = ComponentProps<'div'> &
  VariantProps<typeof stateIconVariants>;

export function StateIcon({
  className,
  variant = 'default',
  children,
  ...props
}: StateIconProps) {
  return (
    <div className={cn(stateIconVariants({ variant }), className)} {...props}>
      {children}
    </div>
  );
}
