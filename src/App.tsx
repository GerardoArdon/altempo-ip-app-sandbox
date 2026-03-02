import { useMemo } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routes } from './store/routesConfig'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { Toaster } from 'react-hot-toast'
import { StepsProvider } from '@/contexts/ProviderMenuEvent'

const { ATP_API_GOOGLE_CLIENT_ID } = atpenv

const App: React.FC = () => {
  // Memoizar el router para que no se recree en cada render
  const router = useMemo(() => createBrowserRouter(routes), [])

  return (
    <GoogleOAuthProvider clientId={ATP_API_GOOGLE_CLIENT_ID as string}>
      <StepsProvider>
        <RouterProvider router={router} />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff'
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff'
              }
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff'
              }
            }
          }}
        />
      </StepsProvider>
    </GoogleOAuthProvider>
  )
}

export default App
