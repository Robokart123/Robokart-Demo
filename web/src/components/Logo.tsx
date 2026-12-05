import { cn } from '../lib/utils'
export function Logo({ className }: { className?: string }) {
  return (
    <>
      <img src="brand/robokart-logo.png" alt="Robokart — Share what you do" width={1161} height={343} className={cn('w-auto dark:hidden', className)} />
      <img src="brand/robokart-logo-light.png" alt="Robokart — Share what you do" width={1161} height={343} className={cn('hidden w-auto dark:block', className)} />
    </>
  )
}
