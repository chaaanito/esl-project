<script>
   import { Router } from 'sv-router'
   import './lib/Router.svelte'
   import { Toaster } from 'svelte-hot-french-toast'
   import { QueryClient } from '@tanstack/svelte-query'
   import { PersistQueryClientProvider } from '@tanstack/svelte-query-persist-client'
   import { get, set, del } from 'idb-keyval'

   const queryClient = new QueryClient({
      defaultOptions: {
         queries: {
            staleTime: 60000,
            gcTime: 1000 * 60 * 60 * 24,
            refetchOnWindowFocus: false,
         },
      },
   })

   const idbPersister = {
      persistClient: async (client) => {
         await set('esl-pro-cache', client)
      },
      restoreClient: async () => {
         return await get('esl-pro-cache')
      },
      removeClient: async () => {
         await del('esl-pro-cache')
      },
   }

   const persistOptions = {
      persister: idbPersister,
      maxAge: 1000 * 60 * 60 * 24,
   }
</script>

<PersistQueryClientProvider client={queryClient} {persistOptions}>
   <Router />
   <Toaster position="bottom-right" />
</PersistQueryClientProvider>
