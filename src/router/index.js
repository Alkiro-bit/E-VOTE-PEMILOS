import { createRouter, createWebHistory } from 'vue-router'

import LoginPage from '../pages/LoginPage.vue'
import Vote from '../pages/voters/Vote.vue'

const routes = [ 
    { path:'/', name: 'Login', component: LoginPage },
    { path:'/vote', name: 'Vote', component: Vote }
]

const router = createRouter({ 
    history: createWebHistory(), 
    routes
})

export default router
