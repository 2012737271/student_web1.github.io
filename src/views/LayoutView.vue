<template>
  <div class="layout-container">
    <!-- 侧边栏 -->
    <aside class="sidebar glass-card" :class="{ 'sidebar-collapsed': sidebarCollapsed }">
      <div class="sidebar-header">
        <div class="logo">
          <div class="logo-icon gradient-bg">📚</div>
          <span class="logo-text" v-show="!sidebarCollapsed">智慧校园</span>
        </div>
        <button class="toggle-sidebar" @click="toggleSidebar">
          <span>{{ sidebarCollapsed ? '▶' : '◀' }}</span>
        </button>
      </div>
      
      <div class="sidebar-menu">
        <div class="user-info">
          <img :src="userStore.user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'" 
               alt="用户头像" 
               class="avatar avatar-lg">
          <div class="user-details" v-show="!sidebarCollapsed">
            <div class="user-name">{{ userStore.user?.name || '用户名' }}</div>
            <div class="user-role">{{ roleText }}</div>
          </div>
        </div>
        
        <nav class="menu">
          <router-link
            v-for="item in menuItems"
            :key="item.id"
            :to="item.path"
            class="menu-item"
            :class="{ active: $route.path === item.path }"
          >
            <span class="menu-icon">{{ item.icon }}</span>
            <span class="menu-text" v-show="!sidebarCollapsed">{{ item.name }}</span>
            <span class="menu-tooltip" v-show="sidebarCollapsed">{{ item.name }}</span>
          </router-link>
        </nav>
      </div>
      
      <div class="sidebar-footer" v-show="!sidebarCollapsed">
        <button class="btn btn-secondary btn-block logout-btn" @click="handleLogout">
          <span>🚪</span>
          <span>退出登录</span>
        </button>
      </div>
    </aside>
    
    <!-- 主内容区域 -->
    <main class="main-content">
      <!-- 顶部导航栏 -->
      <header class="topbar glass-card">
        <div class="breadcrumb">
          <span class="breadcrumb-item">{{ currentRoute.meta.title }}</span>
        </div>
        
        <div class="topbar-actions">
          <button class="action-btn" @click="toggleSearch">
            <span>🔍</span>
          </button>
          <button class="action-btn" @click="toggleNotifications">
            <span>🔔</span>
            <span class="badge">3</span>
          </button>
          <button class="action-btn" @click="toggleFullscreen">
            <span>⛶</span>
          </button>
          
          <div class="theme-switcher">
            <button class="theme-icon" @click="toggleTheme" :title="themeStore.isDark ? '切换亮色模式' : '切换暗色模式'">
              <div v-if="!themeStore.isDark" class="sun-icon"></div>
              <div v-else class="moon-icon"></div>
            </button>
          </div>
          
          <div class="user-menu">
            <img :src="userStore.user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'" 
                 alt="用户头像" 
                 class="avatar"
                 @click="showUserMenu = !showUserMenu">
            
            <div class="dropdown-menu" v-show="showUserMenu">
              <router-link to="/profile" class="dropdown-item">
                <span>👤</span>
                <span>个人中心</span>
              </router-link>
              <router-link to="/settings" class="dropdown-item">
                <span>⚙️</span>
                <span>账号设置</span>
              </router-link>
              <div class="dropdown-divider"></div>
              <button class="dropdown-item" @click="handleLogout">
                <span>🚪</span>
                <span>退出登录</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <!-- 内容区域 -->
      <div class="content-area">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useThemeStore, useThemeTransition } from '../stores/theme'
import { getMenuItems } from '../router'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const themeStore = useThemeStore()
const { toggle: themeToggle } = useThemeTransition()

const sidebarCollapsed = ref(false)
const showUserMenu = ref(false)

const currentRoute = computed(() => route)
const menuItems = computed(() => getMenuItems())

const roleText = computed(() => {
  const role = userStore.user?.role
  switch (role) {
    case 'admin':
      return '系统管理员'
    case 'teacher':
      return '教师'
    case 'student':
      return '学生'
    default:
      return '未知'
  }
})

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

const handleLogout = () => {
  if (confirm('确定要退出登录吗？')) {
    userStore.logout()
    router.push('/login')
  }
}

const toggleTheme = () => {
  themeToggle()
}

const toggleSearch = () => {
  alert('搜索功能开发中...')
}

const toggleNotifications = () => {
  alert('通知功能开发中...')
}

const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}

// 点击外部关闭用户菜单
document.addEventListener('click', (e) => {
  const userMenu = document.querySelector('.user-menu')
  if (userMenu && !userMenu.contains(e.target as Node)) {
    showUserMenu.value = false
  }
})
</script>

<style scoped>
.layout-container {
  display: flex;
  min-height: 100vh;
  position: relative;
}

/* 浮动光点背景 */
.layout-container::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.sidebar {
  width: 280px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-normal);
  background: var(--glass-bg) !important;
  backdrop-filter: var(--glass-blur) !important;
  -webkit-backdrop-filter: var(--glass-blur) !important;
}

.sidebar-collapsed {
  width: 80px;
}

.sidebar-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--glass-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-lg);
  color: var(--white);
  box-shadow: var(--shadow-md);
  position: relative;
  overflow: hidden;
}

.logo-icon::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%);
}

.logo-text {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.toggle-sidebar {
  background: none;
  border: none;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.toggle-sidebar:hover {
  background: var(--glass-bg);
  color: var(--text-primary);
  box-shadow: 0 0 15px rgba(234, 179, 8, 0.2);
}

.sidebar-menu {
  flex: 1;
  padding: 1.5rem 1rem;
  overflow-y: auto;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  margin-bottom: 2rem;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.3);
  transition: all var(--transition-fast);
  position: relative;
  overflow: hidden;
}

.user-info::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s ease;
}

.user-info:hover::before {
  left: 100%;
}

.user-info:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 600;
  color: var(--text-primary);
  font-size: var(--text-sm);
}

.user-role {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: var(--radius-lg);
  text-decoration: none;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
  position: relative;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.3);
  color: var(--text-primary);
  transform: translateX(4px);
}

.menu-item.active {
  background: linear-gradient(135deg, var(--accent-500) 0%, var(--accent-600) 100%);
  color: var(--white);
  box-shadow: var(--shadow-md);
}

.menu-icon {
  font-size: var(--text-lg);
  width: 20px;
  text-align: center;
}

.menu-text {
  font-size: var(--text-sm);
  font-weight: 500;
}

.menu-tooltip {
  position: absolute;
  left: 100%;
  top: 50%;
  transform: translateY(-50%);
  margin-left: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--primary-800);
  color: var(--white);
  font-size: var(--text-xs);
  border-radius: var(--radius-md);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--transition-fast);
}

.sidebar-collapsed .menu-item:hover .menu-tooltip {
  opacity: 1;
}

.sidebar-footer {
  padding: 1.5rem;
  border-top: 1px solid var(--glass-border);
}

.logout-btn {
  padding: 0.75rem;
  font-size: var(--text-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.main-content {
  flex: 1;
  margin-left: 280px;
  transition: margin-left var(--transition-normal);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.sidebar-collapsed + .main-content {
  margin-left: 80px;
}

.topbar {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  border-bottom: 1px solid var(--glass-border);
  background: var(--glass-bg) !important;
  backdrop-filter: var(--glass-blur) !important;
  -webkit-backdrop-filter: var(--glass-blur) !important;
  position: sticky;
  top: 0;
  z-index: 100;
}

.breadcrumb {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.breadcrumb-item {
  font-weight: 500;
  color: var(--text-primary);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.action-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--error-500);
  color: var(--white);
  font-size: var(--text-xs);
  font-weight: 600;
  padding: 0.125rem 0.375rem;
  border-radius: var(--radius-full);
  min-width: 18px;
  text-align: center;
}

.theme-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: var(--text-lg);
  transition: all var(--transition-fast);
}

.theme-btn:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: rotate(180deg);
}

.user-menu {
  position: relative;
}

.user-menu .avatar {
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.user-menu .avatar:hover {
  transform: scale(1.1);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  min-width: 200px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  z-index: 1000;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: var(--text-primary);
  font-size: var(--text-sm);
  transition: all var(--transition-fast);
  border: none;
  background: none;
  width: 100%;
  cursor: pointer;
}

.dropdown-item:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(4px);
}

.dropdown-divider {
  height: 1px;
  background: var(--glass-border);
  margin: 0.5rem 0;
}

.content-area {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
  }
  
  .sidebar.mobile-open {
    transform: translateX(0);
  }
  
  .sidebar-collapsed {
    transform: translateX(-100%);
  }
  
  .main-content {
    margin-left: 0;
  }
  
  .content-area {
    padding: 1rem;
  }
}

@media (max-width: 640px) {
  .topbar {
    padding: 0 1rem;
  }
  
  .content-area {
    padding: 0.75rem;
  }
}
</style>

<style>
/* 修复滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
}

::-webkit-scrollbar-thumb {
  background: var(--glass-border);
  border-radius: var(--radius-full);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--accent-400);
}
</style>