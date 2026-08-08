import { createRouter, createWebHistory } from 'vue-router'

import LoginPage from '../pages/LoginPage.vue'
import Vote from '../pages/voters/Vote.vue'
import Admin from '../pages/admin/Admin.vue'

const routes = [ 
    { path:'/', name: 'Login', component: LoginPage },
    { 
        path:'/vote', 
        name: 'Vote', 
        component: Vote,
        meta: { requiresAuth: true, roles: ['student', 'teacher'] }
    },
    { 
        path:'/admin', 
        name: 'Admin', 
        component: Admin,
        meta: { requiresAuth: true, roles: ['admin'] }
    }
]

const router = createRouter({ 
    history: createWebHistory(), 
    routes
})

// Hak akses / Navigation Guard
router.beforeEach((to, from, next) => {
    const userStr = localStorage.getItem("currentUser");
    const user = userStr ? JSON.parse(userStr) : null;

    // Jika route membutuhkan autentikasi
    if (to.meta.requiresAuth) {
        if (!user) {
            // Belum login, kembali ke halaman login
            return next({ path: '/' });
        }
        
        // Cek apakah role user diizinkan mengakses route ini
        if (to.meta.roles && !to.meta.roles.includes(user.role)) {
            // Jika role tidak sesuai, redirect ke halamannya masing-masing
            if (user.role === 'admin') {
                return next({ path: '/admin' });
            } else {
                return next({ path: '/vote' });
            }
        }
    } else {
        // Mencegah user yang sudah login mengakses halaman login lagi
        if (to.path === '/' && user) {
            if (user.role === 'admin') {
                return next({ path: '/admin' });
            } else {
                return next({ path: '/vote' });
            }
        }
    }
    
    // Lanjutkan ke route tujuan
    next();
});

export default router
