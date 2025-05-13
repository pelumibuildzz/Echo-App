'use client'

import { ReactNode, useEffect } from 'react'
import { useAuthStore } from '@/stores/useAuthStore'

export function Providers({ children }: { children: ReactNode }) {
  const initialize = useAuthStore(state => state.initialize)

  useEffect(() => {
    initialize()
  }, [initialize])

  return <>{children}</>
}