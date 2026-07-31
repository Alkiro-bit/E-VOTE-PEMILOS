import { createRouter, createWebHistory } from 'vue-router'

import LoginPage from '../pages/LoginPage.vue'
import Vote from '../pages/voters/Vote.vue'
import Admin from '../pages/admin/Admin.vue'

const routes = [ 
    { path:'/', name: 'Login', component: LoginPage },
    { path:'/vote', name: 'Vote', component: Vote },
    { path:'/admin', name: 'Admin', component: Admin}
]

const router = createRouter({ 
    history: createWebHistory(), 
    routes
})

export default router
