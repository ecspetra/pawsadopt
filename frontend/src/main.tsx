import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import { isNotFoundError } from './lib/isNotFound.ts'
import { GoogleOAuthProvider } from '@react-oauth/google'

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            // A missing record won't appear on retry, show the 404 right away
            retry: (failureCount, error) =>
                !isNotFoundError(error) && failureCount < 3,
        },
    },
})

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <GoogleOAuthProvider
                clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
            >
                <App />
            </GoogleOAuthProvider>
        </QueryClientProvider>
    </StrictMode>,
)
