import React from 'react';
import { cn } from '../../lib/utils';

const Card = React.forwardRef(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "rounded-2xl bg-card text-card-foreground shadow-sm border border-border/40 p-6 transition-all hover:shadow-md",
            className
        )}
        {...props}
    >
        {children}
    </div>
));
Card.displayName = "Card";

export { Card };
