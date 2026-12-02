<script lang="ts">
   let {
      brand = 'ESL PRO',
      loginHref = '/login',
      registerHref = '/register',
      imageBase = '/images',
   }: {
      brand?: string
      loginHref?: string
      registerHref?: string
      imageBase?: string
   } = $props()

   let menuOpen = $state(false)

   const nav = [
      { label: 'Skills', href: '#skills' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Speaking practice', href: '#speaking' },
      { label: 'FAQs', href: '#faq' },
   ]

   const skills = [
      {
         title: 'Speaking',
         tag: 'Find your voice',
         image: 'speaking.webp',
         alt: 'Learner practicing spoken English',
         description:
            'Build confidence expressing your ideas, answering questions and having everyday conversations.',
         color: 'bg-violet-100 text-violet-800',
      },
      {
         title: 'Listening',
         tag: 'Train your ears',
         image: 'listening.webp',
         alt: 'Learner listening with headphones',
         description:
            'Practice understanding natural English, different accents and everyday expressions.',
         color: 'bg-sky-100 text-sky-800',
      },
      {
         title: 'Reading',
         tag: 'Expand your world',
         image: 'reading.webp',
         alt: 'Learner reading an English book',
         description:
            'Grow your vocabulary and comprehension through meaningful texts and activities.',
         color: 'bg-emerald-100 text-emerald-800',
      },
      {
         title: 'Writing',
         tag: 'Express yourself',
         image: 'writing.webp',
         alt: 'Learner writing in a notebook',
         description:
            'Develop clearer sentences, stronger grammar and more effective written communication.',
         color: 'bg-amber-100 text-amber-800',
      },
   ]

   const steps = [
      {
         number: '01',
         title: 'Create your account',
         description:
            'Set up your profile and get ready to begin your English learning journey.',
      },
      {
         number: '02',
         title: 'Start practicing',
         description:
            'Choose a skill and work through activities at a pace that feels right for you.',
      },
      {
         number: '03',
         title: 'Keep improving',
         description:
            'Review your practice, revisit challenging topics and build a consistent learning habit.',
      },
   ]

   const faqs = [
      {
         question: 'What does ESL mean?',
         answer:
            'ESL stands for English as a Second Language. It is the study of English by people whose first language is not English.',
      },
      {
         question: 'Do I need to be fluent in English to get started?',
         answer:
            'No. You can begin with the basics and build your confidence one activity at a time.',
      },
      {
         question: 'What do I need for speaking practice?',
         answer:
            'A device with a microphone, an internet connection and a quiet space are recommended. Headphones can also help you hear instructions clearly.',
      },
      {
         question: 'Can I practice at my own pace?',
         answer:
            'The learning experience is designed around regular, flexible practice so you can build a routine that works for you.',
      },
      {
         question: 'How do I get started?',
         answer:
            'Select Get started to visit the registration page. If you already have an account, use the Log in link.',
      },
   ]

   const year = new Date().getFullYear()
   const image = (name: string) => `${imageBase.replace(/\/$/, '')}/${name}`
</script>

{#snippet arrow()}
   <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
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
{/snippet}

{#snippet check()}
   <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      class="h-5 w-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
   >
      <path d="m5 12 4 4L19 6" />
   </svg>
{/snippet}

{#snippet logo()}
   <span
      class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-600 text-white shadow-sm"
   >
      <svg
         aria-hidden="true"
         xmlns="http://www.w3.org/2000/svg"
         class="h-6 w-6"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.7"
         stroke-linecap="round"
         stroke-linejoin="round"
      >
         <path
            d="M4 5.5c3.5-.7 6 .1 8 2v12c-2-1.9-4.5-2.7-8-2zM20 5.5c-3.5-.7-6 .1-8 2v12c2-1.9 4.5-2.7 8-2z"
         /><path d="M7 9h2m-2 3h2m6-3h2m-2 3h2" />
      </svg>
   </span>
   <span class="text-xl font-extrabold tracking-tight">
      {brand}<span class="text-violet-600">.</span>
   </span>
{/snippet}

<svelte:head>
   <title>{brand} | Learn English with confidence</title>
   <meta
      name="description"
      content="Build your English speaking, listening, reading and writing skills with flexible online ESL practice."
   />
</svelte:head>

<div data-theme="light" class="min-h-screen bg-white text-slate-900 antialiased">
   <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3"
   >
      Skip to content
   </a>

   <header
      class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur"
   >
      <div class="navbar mx-auto min-h-[76px] max-w-7xl gap-4 px-5 sm:px-8">
         <div class="navbar-start w-auto flex-1">
            <a
               href="#top"
               class="inline-flex items-center gap-2.5"
               aria-label={`${brand} home`}
            >
               {@render logo()}
            </a>
         </div>
         <nav class="navbar-center hidden lg:flex" aria-label="Main navigation">
            <ul
               class="menu menu-horizontal gap-1 px-0 text-sm font-semibold text-slate-600"
            >
               {#each nav as item (item.href)}
                  <li><a href={item.href}>{item.label}</a></li>
               {/each}
            </ul>
         </nav>
         <div class="navbar-end w-auto flex-1 gap-2">
            <a
               href={loginHref}
               class="btn btn-ghost hidden border-none text-slate-700 sm:inline-flex"
            >
               Log in
            </a>
            <a
               href={registerHref}
               class="btn hidden rounded-xl border-violet-600 bg-violet-600 text-white hover:border-violet-700 hover:bg-violet-700 sm:inline-flex"
            >
               Get started {@render arrow()}
            </a>
            <button
               type="button"
               class="btn btn-ghost btn-square lg:hidden"
               aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
               aria-expanded={menuOpen}
               aria-controls="mobile-nav"
               onclick={() => (menuOpen = !menuOpen)}
            >
               {#if menuOpen}
                  <svg
                     aria-hidden="true"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="2"
                     class="h-6 w-6"
                  >
                     <path d="m6 6 12 12M18 6 6 18" stroke-linecap="round" />
                  </svg>
               {:else}
                  <svg
                     aria-hidden="true"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="2"
                     class="h-6 w-6"
                  >
                     <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" />
                  </svg>
               {/if}
            </button>
         </div>
      </div>
      <nav
         id="mobile-nav"
         aria-label="Mobile navigation"
         class="border-t border-slate-100 px-5 pb-5 pt-2 lg:hidden"
         class:hidden={!menuOpen}
      >
         <ul class="menu w-full gap-1 p-0 text-base">
            {#each nav as item (item.href)}
               <li>
                  <a href={item.href} onclick={() => (menuOpen = false)}>{item.label}</a>
               </li>
            {/each}
         </ul>
         <div class="mt-4 grid grid-cols-2 gap-3">
            <a
               href={loginHref}
               class="btn btn-outline rounded-xl"
               onclick={() => (menuOpen = false)}
            >
               Log in
            </a>
            <a
               href={registerHref}
               class="btn rounded-xl border-violet-600 bg-violet-600 text-white hover:bg-violet-700"
               onclick={() => (menuOpen = false)}
            >
               Get started
            </a>
         </div>
      </nav>
   </header>

   <main id="main-content">
      <section
         id="top"
         class="scroll-mt-24 overflow-hidden bg-gradient-to-br from-violet-50 via-white to-sky-50"
      >
         <div class="hero mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
            <div
               class="hero-content grid w-full max-w-none items-center gap-12 p-0 lg:grid-cols-2 lg:gap-16"
            >
               <div>
                  <span
                     class="badge badge-outline h-auto gap-2 rounded-full border-violet-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-violet-700"
                  >
                     <span class="h-2 w-2 rounded-full bg-violet-500"></span> Your English journey
                     starts here
                  </span>
                  <h1
                     class="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
                  >
                     Learn English.<br /><span class="text-violet-600">
                        Speak with confidence.
                     </span>
                  </h1>
                  <p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                     Make English part of your everyday life. Explore engaging ESL
                     activities, develop real-world language skills and take your next
                     step with confidence.
                  </p>
                  <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                     <a
                        href={registerHref}
                        class="btn btn-lg rounded-xl border-violet-600 bg-violet-600 text-base text-white shadow-sm hover:border-violet-700 hover:bg-violet-700"
                     >
                        Start learning {@render arrow()}
                     </a>
                     <a
                        href="#how-it-works"
                        class="btn btn-lg rounded-xl border-slate-200 bg-white text-base text-slate-800 hover:border-violet-300 hover:bg-violet-50"
                     >
                        See how it works
                     </a>
                  </div>
                  <div
                     class="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-slate-600"
                  >
                     <span class="inline-flex items-center gap-1.5">
                        <span class="text-emerald-600">{@render check()}</span> Flexible practice
                     </span>
                     <span class="inline-flex items-center gap-1.5">
                        <span class="text-emerald-600">{@render check()}</span> Four core skills
                     </span>
                     <span class="inline-flex items-center gap-1.5">
                        <span class="text-emerald-600">{@render check()}</span> Beginner friendly
                     </span>
                  </div>
               </div>
               <div class="relative mx-auto w-full max-w-2xl">
                  <!-- Asset: public/images/hero-learning.webp -->
                  <div
                     class="overflow-hidden rounded-[2rem] border border-violet-100 bg-violet-100 shadow-xl shadow-violet-900/10"
                  >
                     <img
                        src={image('hero-learning.webp')}
                        alt="An English learner wearing headphones, studying on a laptop beside books and a globe"
                        width="605"
                        height="397"
                        fetchpriority="high"
                        class="h-auto w-full"
                     />
                  </div>
                  <div
                     class="absolute -bottom-5 left-3 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:left-6"
                  >
                     <span
                        class="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700"
                     >
                        {@render check()}
                     </span>
                     <div>
                        <p class="text-xs text-slate-500">One step at a time</p>
                        <p class="text-sm font-bold">Progress, not perfection.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <section aria-label="Learning approach" class="border-y border-slate-100 bg-white">
         <div
            class="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 text-center sm:px-8 lg:grid-cols-4"
         >
            {#each [{ value: '4', label: 'Core English skills' }, { value: 'Online', label: 'Learn from anywhere' }, { value: 'Your pace', label: 'Flexible practice' }, { value: 'Real life', label: 'Practical English' }] as item (item.value)}
               <div>
                  <p class="text-xl font-extrabold text-violet-700 sm:text-2xl">
                     {item.value}
                  </p>
                  <p class="mt-1 text-sm text-slate-500">{item.label}</p>
               </div>
            {/each}
         </div>
      </section>

      <section
         id="skills"
         class="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24"
      >
         <div class="mx-auto max-w-2xl text-center">
            <p class="text-sm font-bold uppercase tracking-widest text-violet-600">
               Learn by doing
            </p>
            <h2 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
               Four skills. One confident you.
            </h2>
            <p class="mt-4 leading-relaxed text-slate-600">
               Build a well-rounded foundation in English with practice that connects to
               the way you communicate every day.
            </p>
         </div>
         <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {#each skills as skill (skill.title)}
               <article
                  class="card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
               >
                  <!-- Assets: public/images/speaking.webp, listening.webp, reading.webp, writing.webp -->
                  <figure class="bg-slate-50 px-5 pt-5">
                     <img
                        src={image(skill.image)}
                        alt={skill.alt}
                        width="250"
                        height="192"
                        loading="lazy"
                        class="aspect-[5/4] w-full rounded-xl object-contain"
                     />
                  </figure>
                  <div class="card-body gap-3 p-6">
                     <span
                        class={`badge h-auto border-0 px-3 py-1 text-xs font-semibold ${skill.color}`}
                     >
                        {skill.tag}
                     </span>
                     <h3 class="card-title text-xl font-extrabold">{skill.title}</h3>
                     <p class="text-sm leading-relaxed text-slate-600">
                        {skill.description}
                     </p>
                  </div>
               </article>
            {/each}
         </div>
      </section>

      <section id="how-it-works" class="scroll-mt-24 bg-slate-50 py-20 lg:py-24">
         <div class="mx-auto max-w-7xl px-5 sm:px-8">
            <div class="mx-auto max-w-2xl text-center">
               <p class="text-sm font-bold uppercase tracking-widest text-violet-600">
                  Simple by design
               </p>
               <h2 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Your journey in three steps
               </h2>
               <p class="mt-4 text-slate-600">
                  Getting started with English practice doesn't have to be complicated.
               </p>
            </div>
            <div class="mt-12 grid gap-5 md:grid-cols-3">
               {#each steps as step (step.number)}
                  <article
                     class="card rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                     <div class="card-body p-7">
                        <div
                           class="grid h-14 w-14 place-items-center rounded-2xl bg-violet-100 text-xl font-extrabold text-violet-700"
                        >
                           {step.number}
                        </div>
                        <h3 class="mt-3 text-xl font-bold">{step.title}</h3>
                        <p class="leading-relaxed text-slate-600">{step.description}</p>
                     </div>
                  </article>
               {/each}
            </div>
         </div>
      </section>

      <section
         id="speaking"
         class="scroll-mt-24 mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24"
      >
         <div class="rounded-[2rem] bg-violet-100 p-5 sm:p-10">
            <div
               class="card rounded-2xl border border-violet-200 bg-white shadow-xl shadow-violet-900/10"
            >
               <div class="card-body gap-5 p-5 sm:p-7">
                  <div class="flex items-center justify-between gap-3">
                     <div>
                        <p
                           class="text-xs font-semibold uppercase tracking-wider text-violet-600"
                        >
                           Sample speaking activity
                        </p>
                        <h3 class="mt-1 text-lg font-bold">Everyday conversations</h3>
                     </div>
                     <span
                        class="badge badge-outline border-emerald-200 bg-emerald-50 text-emerald-700"
                     >
                        Practice
                     </span>
                  </div>
                  <div class="rounded-xl bg-slate-50 p-4 sm:p-5">
                     <p class="text-xs font-semibold text-slate-500">Example prompt</p>
                     <p class="mt-2 text-lg font-semibold leading-snug">
                        Tell me about your favorite way to spend the weekend.
                     </p>
                  </div>
                  <div
                     class="flex items-center justify-center gap-1 rounded-xl border border-violet-100 bg-violet-50 py-6"
                     aria-hidden="true"
                  >
                     {#each [12, 22, 36, 19, 42, 30, 16, 38, 48, 26, 35, 18, 31, 15, 23] as height, index (index)}
                        <span
                           class="w-1.5 rounded-full bg-violet-400"
                           style:height={`${height}px`}
                        ></span>
                     {/each}
                  </div>
                  <div class="flex items-center gap-3 text-sm text-slate-600">
                     <span
                        class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-violet-600 text-white"
                     >
                        <svg
                           aria-hidden="true"
                           viewBox="0 0 24 24"
                           class="h-5 w-5"
                           fill="none"
                           stroke="currentColor"
                           stroke-width="1.8"
                           stroke-linecap="round"
                        >
                           <rect x="9" y="3" width="6" height="12" rx="3" /><path
                              d="M5 11a7 7 0 0 0 14 0M12 18v3m-3 0h6"
                           />
                        </svg>
                     </span>
                     <span>
                        <strong class="block text-slate-900">Think it. Say it.</strong> Illustrative
                        preview — not a live recording.
                     </span>
                  </div>
               </div>
            </div>
         </div>
         <div>
            <p class="text-sm font-bold uppercase tracking-widest text-violet-600">
               Make your voice heard
            </p>
            <h2
               class="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl"
            >
               From knowing English to actually speaking it.
            </h2>
            <p class="mt-5 text-lg leading-relaxed text-slate-600">
               Knowing the right words is only the beginning. Build the habit of speaking
               aloud, organizing your thoughts and expressing yourself naturally.
            </p>
            <ul class="mt-6 space-y-4 text-slate-700">
               {#each ['Practice with everyday conversation topics', 'Work on fluency and clearer expression', 'Get comfortable answering questions aloud'] as benefit (benefit)}
                  <li class="flex items-center gap-3">
                     <span
                        class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700"
                     >
                        {@render check()}
                     </span>{benefit}
                  </li>
               {/each}
            </ul>
            <a
               href={registerHref}
               class="btn mt-8 rounded-xl border-violet-600 bg-violet-600 text-white hover:bg-violet-700"
            >
               Begin your journey {@render arrow()}
            </a>
         </div>
      </section>

      <section
         id="faq"
         class="scroll-mt-24 border-t border-slate-100 bg-slate-50 py-20 lg:py-24"
      >
         <div class="mx-auto max-w-3xl px-5 sm:px-8">
            <div class="text-center">
               <p class="text-sm font-bold uppercase tracking-widest text-violet-600">
                  Good to know
               </p>
               <h2 class="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Frequently asked questions
               </h2>
            </div>
            <div class="mt-10 space-y-3">
               {#each faqs as faq (faq.question)}
                  <details
                     class="collapse collapse-arrow rounded-2xl border border-slate-200 bg-white"
                  >
                     <summary class="collapse-title pr-12 text-base font-semibold">
                        {faq.question}
                     </summary>
                     <div
                        class="collapse-content text-sm leading-relaxed text-slate-600 sm:text-base"
                     >
                        <p>{faq.answer}</p>
                     </div>
                  </details>
               {/each}
            </div>
         </div>
      </section>

      <section class="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
         <div
            class="relative overflow-hidden rounded-[2rem] bg-violet-700 px-6 py-14 text-center text-white sm:px-12 sm:py-20"
         >
            <div
               aria-hidden="true"
               class="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full border-[40px] border-white/10"
            ></div>
            <div
               aria-hidden="true"
               class="pointer-events-none absolute -bottom-36 -right-12 h-80 w-80 rounded-full border-[40px] border-white/10"
            ></div>
            <div class="relative mx-auto max-w-2xl">
               <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Your next conversation starts today.
               </h2>
               <p class="mt-4 text-lg leading-relaxed text-violet-100">
                  Take the first step toward the English skills you've always wanted to
                  build.
               </p>
               <a
                  href={registerHref}
                  class="btn btn-lg mt-8 rounded-xl border-white bg-white text-base text-violet-800 hover:bg-violet-100"
               >
                  Get started {@render arrow()}
               </a>
            </div>
         </div>
      </section>
   </main>

   <footer class="border-t border-slate-200 bg-slate-50">
      <div class="mx-auto max-w-7xl px-5 py-10 sm:px-8">
         <div class="grid gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            <div>
               <a
                  href="#top"
                  class="inline-flex items-center gap-2.5"
                  aria-label={`${brand} home`}
               >
                  {@render logo()}
               </a>
               <p class="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                  Making English practice more approachable, one skill and one
                  conversation at a time.
               </p>
            </div>
            <nav
               aria-label="Footer learning links"
               class="flex flex-col items-start gap-3 text-sm text-slate-600"
            >
               <h2 class="font-bold text-slate-900">Explore</h2>
               {#each nav as item (item.href)}<a
                     href={item.href}
                     class="link link-hover hover:text-violet-700"
                  >
                     {item.label}
                  </a>{/each}
            </nav>
            <nav
               aria-label="Account links"
               class="flex flex-col items-start gap-3 text-sm text-slate-600"
            >
               <h2 class="font-bold text-slate-900">Account</h2>
               <a href={loginHref} class="link link-hover hover:text-violet-700">
                  Log in
               </a><a href={registerHref} class="link link-hover hover:text-violet-700">
                  Create an account
               </a>
            </nav>
         </div>
         <div
            class="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500"
         >
            <p>© {year} {brand}. All rights reserved.</p>
            <a href="#top" class="link link-hover">Back to top ↑</a>
         </div>
      </div>
   </footer>
</div>
