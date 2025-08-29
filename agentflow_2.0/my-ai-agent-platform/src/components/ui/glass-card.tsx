import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface GlassCardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'elevated'
}

export function GlassCard({ children, className, variant = 'default' }: GlassCardProps) {
  return (
    <div 
      className={cn(
        "backdrop-blur-glass border border-glass-border rounded-lg",
        variant === 'default' && "bg-glass-bg shadow-card",
        variant === 'elevated' && "bg-glass-bg shadow-soft hover:shadow-glow",
        "transition-all duration-300",
        className
      )}
      style={{
        backgroundColor: 'var(--glass-bg)',
        borderColor: 'var(--glass-border)',
      }}
    >
      {children}
    </div>
  )
}