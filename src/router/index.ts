import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'
import type { MenuItem } from '../types'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('../views/LayoutView.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('../views/DashboardView.vue'),
        meta: { requiresAuth: true, title: '数据看板', icon: 'dashboard', roles: ['admin', 'teacher', 'student'] }
      },
      {
        path: '/students',
        name: 'Students',
        component: () => import('../views/StudentListView.vue'),
        meta: { requiresAuth: true, title: '学生管理', icon: 'students', roles: ['admin', 'teacher'] }
      },
      {
        path: '/teachers',
        name: 'Teachers',
        component: () => import('../views/TeacherListView.vue'),
        meta: { requiresAuth: true, title: '教师管理', icon: 'teachers', roles: ['admin'] }
      },
      {
        path: '/courses',
        name: 'Courses',
        component: () => import('../views/CourseListView.vue'),
        meta: { requiresAuth: true, title: '课程管理', icon: 'courses', roles: ['admin', 'teacher', 'student'] }
      },
      {
        path: '/profile',
        name: 'Profile',
        component: () => import('../views/ProfileView.vue'),
        meta: { requiresAuth: true, title: '个人中心', icon: 'profile', roles: ['admin', 'teacher', 'student'] }
      },
      // 学生编辑页面
      {
        path: '/students/add',
        name: 'StudentAdd',
        component: () => import('../views/StudentFormView.vue'),
        meta: { requiresAuth: true, title: '添加学生', roles: ['admin', 'teacher'] }
      },
      {
        path: '/students/:id/edit',
        name: 'StudentEdit',
        component: () => import('../views/StudentFormView.vue'),
        meta: { requiresAuth: true, title: '编辑学生', roles: ['admin', 'teacher'] }
      },
      // 教师编辑页面
      {
        path: '/teachers/add',
        name: 'TeacherAdd',
        component: () => import('../views/StudentFormView.vue'),
        meta: { requiresAuth: true, title: '添加教师', roles: ['admin'] }
      },
      {
        path: '/teachers/:id/edit',
        name: 'TeacherEdit',
        component: () => import('../views/StudentFormView.vue'),
        meta: { requiresAuth: true, title: '编辑教师', roles: ['admin'] }
      },
      // 课程编辑页面
      {
        path: '/courses/add',
        name: 'CourseAdd',
        component: () => import('../views/StudentFormView.vue'),
        meta: { requiresAuth: true, title: '添加课程', roles: ['admin', 'teacher'] }
      },
      {
        path: '/courses/:id/edit',
        name: 'CourseEdit',
        component: () => import('../views/StudentFormView.vue'),
        meta: { requiresAuth: true, title: '编辑课程', roles: ['admin', 'teacher'] }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && userStore.isLoggedIn) {
    next('/dashboard')
  } else if (to.meta.roles && Array.isArray(to.meta.roles) && !(to.meta.roles as string[]).includes(userStore.userRole || '')) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router

export function getMenuItems(): MenuItem[] {
  const userStore = useUserStore()
  const userRole = userStore.userRole
  
  const allMenus: MenuItem[] = [
    {
      id: 'dashboard',
      name: '数据看板',
      path: '/dashboard',
      icon: '📊',
      roles: ['admin', 'teacher', 'student']
    },
    {
      id: 'students',
      name: '学生管理',
      path: '/students',
      icon: '👥',
      roles: ['admin', 'teacher']
    },
    {
      id: 'teachers',
      name: '教师管理',
      path: '/teachers',
      icon: '👨‍🏫',
      roles: ['admin']
    },
    {
      id: 'courses',
      name: '课程管理',
      path: '/courses',
      icon: '📚',
      roles: ['admin', 'teacher', 'student']
    },
    {
      id: 'profile',
      name: '个人中心',
      path: '/profile',
      icon: '👤',
      roles: ['admin', 'teacher', 'student']
    }
  ]
  
  return allMenus.filter(menu => !menu.roles || menu.roles.includes((userRole || '') as 'admin' | 'teacher' | 'student'))
}