import { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
    icon: LucideIcon
    title: string
    description: string
    action?: {
        label: string
        onClick: () => void
    }
    suggestions?: string[]
    className?: string
}

export function EmptyState({
    icon: Icon,
    title,
    description,
    action,
    suggestions,
    className = ""
}: EmptyStateProps) {
    return (
        <div className={`text-center py-16 px-4 ${className}`}>
            {/* Animated Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-blue-500/10 animate-pulse" />
                <Icon className="w-10 h-10 text-muted-foreground relative z-10" />
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-2">{title}</h3>

            {/* Description */}
            <p className="text-muted-foreground text-lg max-w-md mx-auto mb-6">
                {description}
            </p>

            {/* Action Button */}
            {action && (
                <Button
                    onClick={action.onClick}
                    className="mb-6"
                    size="lg"
                >
                    {action.label}
                </Button>
            )}

            {/* Suggestions */}
            {suggestions && suggestions.length > 0 && (
                <div className="max-w-md mx-auto">
                    <p className="text-sm font-medium text-muted-foreground mb-3">
                        Try:
                    </p>
                    <ul className="space-y-2">
                        {suggestions.map((suggestion, index) => (
                            <li
                                key={index}
                                className="text-sm text-muted-foreground flex items-center justify-center gap-2"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                {suggestion}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}
