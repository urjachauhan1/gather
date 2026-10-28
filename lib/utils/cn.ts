/**
 * Joins class names, skipping empty values, so components can combine their
 * base classes with optional ones: cn("p-4", isActive && "bg-coral-100", className)
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
