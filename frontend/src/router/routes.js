const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('src/pages/loginPage.vue') },
      { path: 'salas', component: () => import('src/pages/SalasPage.vue') },
      { path: 'agendamentos', component: () => import('pages/AgendamentosPage.vue') },
      { path: 'calendario', component: () => import('pages/CalendarioPage.vue') },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
