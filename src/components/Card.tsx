import { ReactNode, forwardRef } from 'react'
import { clsx } from 'clsx'

interface CardProps {
  children: ReactNode
  className?: string
  padding?: boolean
}

export function Card({ children, className, padding = true }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-white rounded-xl border border-gray-200 shadow-sm',
        padding && 'p-6',
        className
      )}
    >
      {children}
    </div>
  )
}

export const CardHeader = forwardRef<
  HTMLDivElement,
  { className?: string; children?: ReactNode }
>(function CardHeader({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={clsx('flex flex-col space-y-1.5 p-6', className)}
      {...props}
    />
  )
})

export const CardTitle = forwardRef<
  HTMLHeadingElement,
  { className?: string; children?: ReactNode }
>(function CardTitle({ className, ...props }, ref) {
  return (
    <h3
      ref={ref}
      className={clsx(
        'text-xl font-semibold leading-none tracking-tight text-gray-900',
        className
      )}
      {...props}
    />
  )
})

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  { className?: string; children?: ReactNode }
>(function CardDescription({ className, ...props }, ref) {
  return (
    <p ref={ref} className={clsx('text-sm text-gray-500', className)} {...props} />
  )
})

export const CardContent = forwardRef<
  HTMLDivElement,
  { className?: string; children?: ReactNode }
>(function CardContent({ className, ...props }, ref) {
  return (
    <div ref={ref} className={clsx('p-6 pt-0', className)} {...props} />
  )
})

export const CardFooter = forwardRef<
  HTMLDivElement,
  { className?: string; children?: ReactNode }
>(function CardFooter({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={clsx('flex items-center p-6 pt-0', className)}
      {...props}
    />
  )
})
