// import Vue from 'vue';
// import Router from 'vue-router';
// import Issues from './views/Issues.vue';
// import New from './views/New.vue';
// import Edit from './views/Edit.vue';
// import Test from './views/Test.vue';
// import Show from './views/Show.vue';
// import RegisterAccount from './views/RegisterAccount.vue';
// import Login from './views/Login.vue';
// //this is used for .vue to map routers instead of hardcode new/123
// Vue.use(Router);

// export default new Router({
//   mode: 'history',
//   base: process.env.BASE_URL,
//   linkActiveClass: 'active',
//   routes: [
//     {
//         path: '/',
//         redirect: '/user'
//     },
//     {
//         path: '/user',
//         name: 'user',
//         component: RegisterAccount
//     },
//     {
//         path: '/login',
//         name: 'login',
//         component: Login
//     },
//     {
//         path: '/issues',
//         name: 'issues',
//         component: Issues
//     },
//     {
//         path: '/issues/new',
//         component: New
//     }
//     ,
//     {
//         path : '/issues/:id',
//         name : 'show',//show here will be call in Issues.vue 
//         component : Show
//     },
//     {
//         path : '/issues/:id/edit',
//         name : 'edit',
//         component : Edit
//     },
//     {
//         path : '/test',
//         name : 'test',
//         component : Test
//     }
//   ]
// });




import Vue from 'vue';
import Router from 'vue-router';
import Issues from './views/Issues.vue';
import New from './views/New.vue';
import Edit from './views/Edit.vue';
import Test from './views/Test.vue';
import Show from './views/Show.vue';
import RegisterAccount from './views/RegisterAccount.vue';
import Login from './views/Login.vue';
import TestHome from './views/Test_home.vue'; // Import Test_home.vue

Vue.use(Router);

const router = new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  linkActiveClass: 'active',
  routes: [
    {
        path: '/',
        redirect: '/user'
    },
    {
        path: '/user',
        name: 'user',
        component: RegisterAccount
    },
    {
        path: '/login',
        name: 'login',
        component: Login
    },
    {
        path: '/issues',
        name: 'issues',
        component: Issues,
        meta: { requiresAuth: true }
    },
    {
        path: '/issues/new',
        component: New,
        meta: { requiresAuth: true }
    },
    {
        path : '/issues/:id',
        name : 'show',
        component : Show,
        meta: { requiresAuth: true }
    },
    {
        path : '/issues/:id/edit',
        name : 'edit',
        component : Edit,
        meta: { requiresAuth: true }
    },
    {
        path : '/test',
        name : 'test',
        component : Test
    },
    {
        path : '/test-home',
        name : 'test-home',
        component : TestHome // Lazy load Test_home.vue
    }
  ]
});

// 🔐 ADD THIS PART
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');

  if (to.matched.some(record => record.meta.requiresAuth) && !token) {
    next('/login'); // redirect if not logged in
  } else {
    next();
  }
});

export default router;