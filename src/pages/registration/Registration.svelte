<script lang="ts">
   // Svelte 5 + Tailwind CSS + DaisyUI. No additional dependencies.
   // Supply onRegister from your application's authentication layer.
   type RegistrationData = { name: string; email: string; password: string }
   let {
      brand = 'StudyLive',
      homeHref = '/',
      loginHref = '/login',
      imageBase = '/images',
      termsHref = '',
      privacyHref = '',
      onRegister,
   }: {
      brand?: string
      homeHref?: string
      loginHref?: string
      imageBase?: string
      termsHref?: string
      privacyHref?: string
      onRegister?: (data: RegistrationData) => void | Promise<void>
   } = $props()

   let name = $state('')
   let email = $state('')
   let password = $state('')
   let confirmation = $state('')
   let accepted = $state(false)
   let showPassword = $state(false)
   let showConfirmation = $state(false)
   let pending = $state(false)
   let error = $state('')
   let success = $state('')
   let mismatch = $derived(confirmation.length > 0 && confirmation !== password)
   const year = new Date().getFullYear()
   const benefits = [
      'Begin at your own level',
      'Develop practical English skills',
      'Build confidence with regular practice',
   ]

   async function submit(event: SubmitEvent) {
      event.preventDefault()
      if (pending) return
      error = ''
      success = ''
      if (!name.trim()) {
         error = 'Please enter your name.'
         return
      }
      if (password.length < 8) {
         error = 'Use at least 8 characters for your password.'
         return
      }
      if (password !== confirmation) {
         error = 'Your passwords do not match.'
         return
      }
      if (termsHref && !accepted) {
         error = 'Please accept the Terms of Service.'
         return
      }
      if (!onRegister) {
         error = 'Registration is not configured yet.'
         return
      }
      pending = true
      try {
         await onRegister({ name: name.trim(), email: email.trim(), password })
         password = ''
         confirmation = ''
         success =
            'Your account has been created. Follow any verification instructions from the service before signing in.'
      } catch {
         error = 'Unable to create your account. Please check your details and try again.'
      } finally {
         pending = false
      }
   }
</script>

{#snippet logo()}
   <span
      class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-600 text-white shadow-sm"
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
      {brand}<span class="text-violet-600">.</span>
   </span>
{/snippet}

{#snippet eye(visible: boolean)}
   <svg
      aria-hidden="true"
      class="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
   >
      {#if visible}
         <path
            d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7M9.9 5.2A11 11 0 0 1 12 5c5.5 0 9 7 9 7a17 17 0 0 1-2.3 3.1M6.2 6.2C4.1 8 3 12 3 12s3.5 7 9 7a9 9 0 0 0 4.8-1.4"
         />
      {:else}
         <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle
            cx="12"
            cy="12"
            r="3"
         />
      {/if}
   </svg>
{/snippet}

{#snippet check()}
   <svg
      aria-hidden="true"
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

<svelte:head>
   <title>Create account | {brand}</title>
   <meta name="description" content="Start your English learning journey today." />
</svelte:head>

<div data-theme="light" class="min-h-screen bg-white text-slate-900 antialiased">
   <div class="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-2">
      <section
         class="flex min-w-0 flex-col px-6 py-6 sm:px-12 lg:px-14"
         aria-labelledby="auth-heading"
      >
         <header class="flex flex-wrap items-center justify-between gap-4">
            <a
               href={homeHref}
               class="inline-flex items-center gap-2.5"
               aria-label={`${brand} home`}
            >
               {@render logo()}
            </a>
            <a
               href={homeHref}
               class="btn btn-ghost btn-sm rounded-xl font-semibold text-slate-600 hover:text-violet-700"
            >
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
               <span>Back to home</span>
            </a>
         </header>
         <main class="flex flex-1 items-center justify-center py-10 sm:py-12">
            <div class="w-full max-w-md">
               <div class="mb-7">
                  <span
                     class="badge h-auto rounded-full border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700"
                  >
                     GET STARTED
                  </span>
                  <h1
                     id="auth-heading"
                     class="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl"
                  >
                     Create your account
                  </h1>
                  <p class="mt-3 text-base leading-relaxed text-slate-600">
                     Start your English learning journey today.
                  </p>
               </div>
               <div class="card rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <form
                     class="card-body gap-5 p-5 sm:p-7"
                     method="post"
                     onsubmit={submit}
                     aria-busy={pending}
                  >
                     {#if error}
                        <div class="alert alert-error rounded-xl text-sm" role="alert">
                           <span>{error}</span>
                        </div>
                     {/if}
                     {#if success}
                        <div class="alert alert-success rounded-xl text-sm" role="status">
                           <span>{success}</span>
                        </div>
                     {/if}
                     <fieldset disabled={pending} class="min-w-0 space-y-4">
                        <div class="space-y-1.5">
                           <label
                              for="register-name"
                              class="block text-sm font-semibold text-slate-700"
                           >
                              Full name
                           </label>
                           <input
                              id="register-name"
                              name="name"
                              type="text"
                              bind:value={name}
                              autocomplete="name"
                              required
                              class="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white text-base text-slate-900 outline-none focus:border-violet-500 focus:outline-violet-500/30"
                              placeholder="Your full name"
                           />
                        </div>
                        <div class="space-y-1.5">
                           <label
                              for="register-email"
                              class="block text-sm font-semibold text-slate-700"
                           >
                              Email address
                           </label>
                           <input
                              id="register-email"
                              name="email"
                              type="email"
                              bind:value={email}
                              autocomplete="email"
                              autocapitalize="none"
                              spellcheck={false}
                              required
                              class="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white text-base text-slate-900 outline-none focus:border-violet-500 focus:outline-violet-500/30"
                              placeholder="you@example.com"
                           />
                        </div>
                        <div class="space-y-1.5">
                           <label
                              for="register-password"
                              class="block text-sm font-semibold text-slate-700"
                           >
                              Password
                           </label>
                           <div class="relative">
                              <input
                                 id="register-password"
                                 name="register-password"
                                 type={showPassword ? 'text' : 'password'}
                                 bind:value={password}
                                 autocomplete="new-password"
                                 required
                                 minlength={8}
                                 aria-describedby="register-password-hint"
                                 class="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white text-base text-slate-900 outline-none focus:border-violet-500 focus:outline-violet-500/30 pr-12"
                                 placeholder="Enter your password"
                              />
                              <button
                                 type="button"
                                 class="btn btn-ghost btn-sm btn-square absolute right-2 top-2 text-slate-500 hover:text-violet-700"
                                 aria-label={showPassword
                                    ? 'Hide password'
                                    : 'Show password'}
                                 aria-controls="register-password"
                                 onclick={() => (showPassword = !showPassword)}
                              >
                                 {@render eye(showPassword)}
                              </button>
                           </div>
                           <p id="register-password-hint" class="text-xs text-slate-500">
                              Use at least 8 characters.
                           </p>
                        </div>
                        <div class="space-y-1.5">
                           <label
                              for="register-confirmation"
                              class="block text-sm font-semibold text-slate-700"
                           >
                              Confirm password
                           </label>
                           <div class="relative">
                              <input
                                 id="register-confirmation"
                                 name="register-confirmation"
                                 type={showConfirmation ? 'text' : 'password'}
                                 bind:value={confirmation}
                                 autocomplete="new-password"
                                 required
                                 aria-invalid={mismatch}
                                 aria-describedby="register-confirmation-hint"
                                 class="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white text-base text-slate-900 outline-none focus:border-violet-500 focus:outline-violet-500/30 pr-12"
                                 placeholder="Enter your password"
                              />
                              <button
                                 type="button"
                                 class="btn btn-ghost btn-sm btn-square absolute right-2 top-2 text-slate-500 hover:text-violet-700"
                                 aria-label={showConfirmation
                                    ? 'Hide confirm password'
                                    : 'Show confirm password'}
                                 aria-controls="register-confirmation"
                                 onclick={() => (showConfirmation = !showConfirmation)}
                              >
                                 {@render eye(showConfirmation)}
                              </button>
                           </div>
                           <p
                              id="register-confirmation-hint"
                              class="text-xs text-red-700"
                              aria-live="polite"
                           >
                              {mismatch ? 'Passwords do not match.' : ''}
                           </p>
                        </div>
                        {#if termsHref}
                           <div
                              class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                           >
                              <input
                                 id="register-terms"
                                 type="checkbox"
                                 name="terms"
                                 class="checkbox checkbox-sm mt-0.5 shrink-0 border-slate-300 checked:border-violet-600 checked:bg-violet-600 checked:text-white"
                                 bind:checked={accepted}
                                 required
                              />
                              <div>
                                 <label for="register-terms" class="cursor-pointer">
                                    I agree to the
                                 </label>
                                 <a
                                    href={termsHref}
                                    class="link link-hover font-semibold text-violet-700"
                                 >
                                    Terms of Service
                                 </a>{#if privacyHref}
                                    and acknowledge the <a
                                       href={privacyHref}
                                       class="link link-hover font-semibold text-violet-700"
                                    >
                                       Privacy Policy
                                    </a>{/if}.
                              </div>
                           </div>
                        {:else if privacyHref}
                           <p class="text-sm text-slate-600">
                              Read our <a
                                 href={privacyHref}
                                 class="link link-hover font-semibold text-violet-700"
                              >
                                 Privacy Policy
                              </a> to learn how your information is handled.
                           </p>
                        {/if}
                     </fieldset>
                     <button
                        type="submit"
                        disabled={pending}
                        class="btn h-12 w-full rounded-xl border-violet-600 bg-violet-600 text-base font-bold text-white shadow-sm hover:border-violet-700 hover:bg-violet-700"
                     >
                        {#if pending}<span
                              class="loading loading-spinner loading-sm"
                              aria-hidden="true"
                           ></span>Creating account...{:else}Create account<svg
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
                           </svg>{/if}
                     </button>
                     <div class="divider my-0"></div>
                     <p class="text-center text-sm text-slate-600">
                        Already have an account? <a
                           href={loginHref}
                           class="link link-hover font-bold text-violet-700"
                        >
                           Sign in
                        </a>
                     </p>
                  </form>
               </div>
            </div>
         </main>
         <footer class="text-center text-xs text-slate-500 sm:text-left">
            © {year}
            {brand}. All rights reserved.
         </footer>
      </section>
      <aside
         class="relative hidden overflow-hidden bg-gradient-to-br from-violet-50 via-violet-100 to-sky-50 px-12 py-12 lg:flex lg:items-center lg:justify-center xl:px-20"
         aria-label={`Learning with ${brand}`}
      >
         <div
            aria-hidden="true"
            class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl"
         ></div>
         <div
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl"
         ></div>
         <div class="relative w-full max-w-xl">
            <span
               class="badge h-auto gap-2 rounded-full border-violet-200 bg-white px-4 py-2 text-xs font-bold tracking-wide text-violet-700"
            >
               <span class="h-2 w-2 rounded-full bg-violet-500"></span>START YOUR ENGLISH
               JOURNEY
            </span>
            <h2
               class="mt-5 text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl"
            >
               Your next chapter starts here.
            </h2>
            <p class="mt-4 text-lg leading-relaxed text-slate-600">
               Make English a part of your everyday life, one activity at a time.
            </p>
            <!-- Image template: public/images/hero-learning.webp -->
            <div
               class="mt-8 overflow-hidden rounded-[2rem] border border-white bg-white shadow-xl shadow-violet-900/10"
            >
               <img
                  src={`${imageBase.replace(/\/$/, '')}/hero-learning.webp`}
                  alt="English learner studying with headphones and a laptop"
                  width="605"
                  height="397"
                  class="h-auto w-full"
               />
            </div>
            <ul class="mt-8 space-y-3 text-sm font-semibold text-slate-700">
               {#each benefits as benefit (benefit)}
                  <li class="flex items-center gap-3">
                     <span
                        class="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm"
                     >
                        {@render check()}
                     </span>{benefit}
                  </li>
               {/each}
            </ul>
         </div>
      </aside>
   </div>
</div>
