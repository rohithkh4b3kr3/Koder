"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    value?: number
    size?: 'sm' | 'default' | 'lg'
    showLabel?: boolean
    animated?: boolean
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
    ({ className, value = 0, size = 'default', showLabel = false, animated = true, ...props }, ref) => {
        const clampedValue = Math.min(100, Math.max(0, value))
        
        const sizes = {
            sm: "h-1",
            default: "h-2",
            lg: "h-3"
        }
        
        return (
            <div className="w-full">
                <div
                    ref={ref}
                    className={cn(
                        "relative w-full overflow-hidden rounded-full bg-muted",
                        sizes[size],
                        className
                    )}
                    {...props}
                >
                    <motion.div
                        className="h-full rounded-full bg-foreground"
                        initial={animated ? { width: 0 } : false}
                        animate={{ width: `${clampedValue}%` }}
                        transition={{ 
                            duration: 0.8, 
                            ease: [0.32, 0.72, 0, 1]
                        }}
                    />
                </div>
                {showLabel && (
                    <div className="mt-1.5 text-right">
                        <span className="text-xs font-medium text-muted-foreground">{Math.round(clampedValue)}%</span>
                    </div>
                )}
            </div>
        )
    }
)
Progress.displayName = "Progress"

export { Progress }
