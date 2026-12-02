<script lang="ts">
   // Svelte 5 + Tailwind CSS 4 + DaisyUI 5.
   // Asset: public/images/page-not-found.webp
   let {
      brand = 'StudyLive',
      homeHref = '/',
      loginHref = '/login',
      imageBase = '/images',
   }: {
      brand?: string
      homeHref?: string
      loginHref?: string
      imageBase?: string
   } = $props()

   const year = new Date().getFullYear()
   const illustration = $derived(`${imageBase.replace(/\/$/, '')}/page-not-found.webp`)
</script>

<svelte:head>
   <title>Page not found | {brand}</title>
   <meta name="robots" content="noindex" />
</svelte:head>

<div
   data-theme="light"
   class="flex min-h-screen flex-col bg-base-100 text-base-content antialiased"
>
   <header class="border-b border-base-300/70 bg-base-100">
      <div
         class="navbar mx-auto min-h-[76px] max-w-7xl justify-between gap-4 px-5 sm:px-8"
      >
         <a
            href={homeHref}
            class="inline-flex items-center gap-2.5"
            aria-label={`${brand} home`}
         >
            <span
               class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-content shadow-sm"
            >
               <svg
                  aria-hidden="true"
                  class="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
               >
                  <path
                     d="M4 5.5c3.5-.7 6 .1 8 2v12c-2-1.9-4.5-2.7-8-2zM20 5.5c-3.5-.7-6 .1-8 2v12c2-1.9 4.5-2.7 8-2zM7 9h2m-2 3h2m6-3h2m-2 3h2"
                  />
               </svg>
            </span>
            <span class="text-xl font-extrabold tracking-tight">
               {brand}<span class="text-primary">.</span>
            </span>
         </a>
         <a href={homeHref} class="btn btn-ghost btn-sm font-semibold">
            <svg
               aria-hidden="true"
               class="h-4 w-4"
               viewBox="0 0 24 24"
               fill="none"
               stroke="currentColor"
               stroke-width="1.8"
               stroke-linecap="round"
               stroke-linejoin="round"
            >
               <path d="m12 19-7-7 7-7m-7 7h14" />
            </svg>
            <span class="hidden sm:inline">Back to home</span><span class="sm:hidden">
               Home
            </span>
         </a>
      </div>
   </header>

   <main
      class="hero flex flex-1 items-center overflow-hidden bg-gradient-to-br from-violet-50 via-base-100 to-sky-50"
   >
      <div
         class="hero-content mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16"
      >
         <section
            aria-labelledby="not-found-heading"
            class="mx-auto max-w-xl text-center lg:mx-0 lg:text-left"
         >
            <span
               class="badge badge-primary badge-soft h-auto rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider"
            >
               <span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
               Page not found
            </span>
            <p
               class="mt-5 text-7xl font-extrabold leading-none tracking-tighter text-primary sm:text-8xl lg:text-9xl"
               aria-label="Error 404"
            >
               404
            </p>
            <h1
               id="not-found-heading"
               class="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
               Oops! A little <span class="text-primary">lost in translation.</span>
            </h1>
            <p class="mt-5 text-base leading-relaxed text-base-content/70 sm:text-lg">
               The page you're looking for may have moved, been removed, or never existed.
               But your English learning journey doesn't have to stop here.
            </p>
            <div
               class="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            >
               <a href={homeHref} class="btn btn-primary btn-lg shadow-sm">
                  <svg
                     aria-hidden="true"
                     class="h-5 w-5"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     stroke-linejoin="round"
                  >
                     <path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9" />
                  </svg>
                  Back to homepage
               </a>
               <a
                  href={loginHref}
                  class="btn btn-outline btn-lg border-base-300 bg-base-100 text-base-content hover:border-primary hover:bg-primary/5 hover:text-primary"
               >
                  Log in
                  <svg
                     aria-hidden="true"
                     class="h-5 w-5"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     stroke-linejoin="round"
                  >
                     <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
               </a>
            </div>
         </section>

         <figure class="relative mx-auto w-full max-w-xl pb-5 lg:max-w-none">
            <div
               class="overflow-hidden rounded-[2rem] border border-primary/10 bg-violet-100 shadow-xl shadow-violet-900/10"
            >
               <img
                  src={illustration}
                  alt="A puzzled English learner wearing headphones and looking at a map beside a globe and books"
                  width="1200"
                  height="900"
                  fetchpriority="high"
                  class="h-auto w-full"
               />
            </div>
            <div
               class="card absolute bottom-0 left-2 max-w-[calc(100%-1rem)] flex-row items-center gap-3 rounded-box border border-base-300 bg-base-100 px-4 py-3 shadow-lg sm:left-6"
            >
               <span
                  class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"
                  aria-hidden="true"
               >
                  <svg
                     class="h-5 w-5"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8"
                     stroke-linecap="round"
                     stroke-linejoin="round"
                  >
                     <circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" />
                  </svg>
               </span>
               <div>
                  <p class="text-xs text-base-content/60">Every detour is a lesson.</p>
                  <p class="text-sm font-bold">Keep learning, keep exploring.</p>
               </div>
            </div>
         </figure>
      </div>
   </main>

   <footer class="border-t border-base-300/70 bg-base-100">
      <div
         class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-center text-sm text-base-content/60 sm:flex-row sm:px-8 sm:text-left"
      >
         <p>© {year} {brand}. All rights reserved.</p>
         <p>Learn English. Speak with confidence.</p>
      </div>
   </footer>
</div>
