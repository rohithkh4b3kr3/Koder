import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'outline' | 'ghost' | 'secondary' | 'destructive'
    size?: 'default' | 'sm' | 'lg' | 'xl' | 'icon'
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', asChild = false, children, ...props }, ref) => {
        const variants = {
            default: "bg-foreground text-background hover:bg-foreground/90",
            outline: "border border-border bg-transparent hover:bg-muted hover:border-foreground/20",
            ghost: "hover:bg-muted",
            secondary: "bg-muted text-foreground hover:bg-muted/80",
            destructive: "bg-destructive text-white hover:bg-destructive/90"
        }
        const sizes = {
            default: "h-10 px-5 py-2 text-sm",
            sm: "h-9 px-4 text-xs",
            lg: "h-11 px-6 text-sm",
            xl: "h-12 px-8 text-base",
            icon: "h-10 w-10"
        }

        const mergedClassName = cn(
            "inline-flex items-center justify-center whitespace-nowrap rounded-lg font-medium tracking-tight ring-offset-background transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer hover:scale-[1.02] active:scale-[0.98]",
            (variants as Record<string, string>)[variant],
            (sizes as Record<string, string>)[size],
            className
        )

        if (asChild && React.isValidElement(children)) {
            const child = children as React.ReactElement<{ className?: string }>
            const childClassName = cn(child.props.className, mergedClassName)

            return React.cloneElement(child, {
                className: childClassName,
            } as React.HTMLAttributes<HTMLElement>)
        }

        return (
            <button
                ref={ref}
                className={mergedClassName}
                {...props}
            >
                {children}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button }
