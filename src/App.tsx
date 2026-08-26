import React, { useEffect, useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { subscribeLoading } from './request/loading'
import { clearRequestError, subscribeRequestError } from './request/error'

function RequestBridge() {
  const [loadingCount, setLoadingCount] = useState(0)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = subscribeLoading(setLoadingCount)
    return () => {
      unsubscribe()
    }
  }, [])

  useEffect(() => {
    const unsubscribe = subscribeRequestError(setErrorMessage)
    return () => {
      unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!errorMessage) return

    const timer = window.setTimeout(() => {
      clearRequestError()
    }, 3200)

    return () => {
      window.clearTimeout(timer)
    }
  }, [errorMessage])

  return (
    <>
      {loadingCount > 0 && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
          <div className="rounded-2xl bg-white px-5 py-4 shadow-2xl border border-slate-200 flex items-center gap-3">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
            <span className="text-sm font-medium text-slate-700">请求处理中...</span>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="fixed top-5 left-1/2 z-[9999] -translate-x-1/2 px-4">
          <div className="max-w-[calc(100vw-2rem)] whitespace-nowrap rounded-2xl border border-red-200 bg-white px-4 py-3 text-sm font-medium text-red-700 shadow-2xl">
            {errorMessage}
          </div>
        </div>
      )}
    </>
  )
}

export const App: React.FC = () => {
  return (
    <>
      <RequestBridge />
      <RouterProvider router={router} />
    </>
  )
}
