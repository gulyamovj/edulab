import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import '@lib/i18n/i18-next.ts'
import '@utils/js-logger.ts'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@utils'

ReactDOM.createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  <QueryClientProvider client={queryClient}>
    <App />
    {/* <ReactQueryDevtools initialIsOpen={false} position='right' client={queryClient} /> */}
  </QueryClientProvider>,
  // </StrictMode>,
)
