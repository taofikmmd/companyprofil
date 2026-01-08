import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/HomePage",
            name: "HomePage",
            component: () => import("../views/HomePage.vue")
        },
        {
            path: "/About",
            name: "About",
            component: () => import("../views/about.vue")
        },
        {
            path: "/Service",
            name: "Service",
            component: () => import("../views/service.vue")
        },

    ],
})

export default router
