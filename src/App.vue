<script setup lang="ts">
import { onMounted } from 'vue'
import { useUserStore } from './stores/user'

const userStore = useUserStore()

// 初始化用户数据
onMounted(() => {
  // 模拟从localStorage恢复登录状态
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')
  if (token) {
    // 根据token解析用户角色
    const role = token.includes('admin') ? 'admin' : token.includes('teacher') ? 'teacher' : 'student'
    const names = { admin: '系统管理员', teacher: '张老师', student: '李同学' }
    userStore.setUser({
      id: '1',
      username: role,
      role: role as 'admin' | 'teacher' | 'student',
      name: names[role as keyof typeof names],
      email: `${role}@school.edu.cn`,
      phone: '13800000000',
      status: 'active',
      createdAt: '2024-01-01'
    })
  }
})
</script>

<template>
  <router-view />
</template>

<style>
/* 全局动画样式 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.scale-in {
  animation: scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.slide-in {
  animation: slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
</style>