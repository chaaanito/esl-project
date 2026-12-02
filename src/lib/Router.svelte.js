import { createRouter } from 'sv-router'
import Login from '../pages/login/Login.svelte'
import Landing from '../pages/landing/Landing.svelte'
import Registration from '../pages/registration/Registration.svelte'
import PageNotFound from '../pages/pagenotfound/PageNotFound.svelte'
import Dashboard from '../pages/dashboard/Dashboard.svelte'
import Layout from '../layouts/Layout.svelte'

export const { p, navigate, isActive, route } = createRouter({
   '/': Landing,
   '/login': Login,
   '/register': Registration,
   '/dashboard': {
      '/': Dashboard,
      layout: Layout,
   },
   '*': PageNotFound,
})
