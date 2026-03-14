<template>
  <div class="profile-container">
    <!-- 背景光效 -->
    <div class="floating-orb floating-orb-1"></div>
    <div class="floating-orb floating-orb-2"></div>
    <div class="floating-orb floating-orb-3"></div>
    
    <!-- 个人信息卡片 -->
    <div class="profile-header glass-card card-glow fade-in">
      <div class="profile-cover light-field"></div>
      <div class="profile-info">
        <div class="avatar-wrapper hover-light" @click="showAvatarCropper = true">
          <img :src="userStore.user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'" 
               alt="用户头像" 
               class="profile-avatar">
          <div class="avatar-edit-overlay">
            <span>编辑</span>
          </div>
        </div>
        <div class="profile-details">
          <h1 class="profile-name">{{ userStore.user?.name || '用户名' }}</h1>
          <p class="profile-role">{{ roleText }}</p>
          <p class="profile-email">{{ userStore.user?.email }}</p>
        </div>
        <button class="btn btn-secondary edit-btn" @click="showEditModal = true">
          <span>✏️</span>
          <span>编辑资料</span>
        </button>
      </div>
    </div>

    <!-- 统计信息 -->
    <div class="stats-grid grid-4 fade-in" style="animation-delay: 0.1s">
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg">📚</div>
        <div class="stat-content">
          <div class="stat-value">12</div>
          <div class="stat-label">选课数量</div>
        </div>
      </div>
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg-2">⭐</div>
        <div class="stat-content">
          <div class="stat-value">85</div>
          <div class="stat-label">平均成绩</div>
        </div>
      </div>
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg-3">🏆</div>
        <div class="stat-content">
          <div class="stat-value">3</div>
          <div class="stat-label">获得奖项</div>
        </div>
      </div>
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg-4">📅</div>
        <div class="stat-content">
          <div class="stat-value">{{ joinDays }}</div>
          <div class="stat-label">加入天数</div>
        </div>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="content-grid grid-2 fade-in" style="animation-delay: 0.2s">
      <!-- 基本信息 -->
      <div class="info-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">📋 基本信息</h3>
          <button class="btn btn-sm btn-secondary" @click="showEditModal = true">编辑</button>
        </div>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">用户ID</span>
            <span class="info-value">{{ userStore.user?.id }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">用户名</span>
            <span class="info-value">{{ userStore.user?.username }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">手机号</span>
            <span class="info-value">{{ userStore.user?.phone }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">邮箱</span>
            <span class="info-value">{{ userStore.user?.email }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">账号状态</span>
            <span class="info-value">
              <span class="status-badge active">正常</span>
            </span>
          </div>
          <div class="info-item">
            <span class="info-label">注册时间</span>
            <span class="info-value">{{ userStore.user?.createdAt }}</span>
          </div>
        </div>
      </div>

      <!-- 安全设置 -->
      <div class="settings-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">🔐 安全设置</h3>
        </div>
        <div class="settings-list">
          <div class="setting-item hover-light" @click="showPasswordModal = true">
            <div class="setting-icon">🔑</div>
            <div class="setting-content">
              <div class="setting-title">修改密码</div>
              <div class="setting-desc">定期修改密码可以保护账户安全</div>
            </div>
            <span class="setting-arrow">›</span>
          </div>
          <div class="setting-item hover-light" @click="handleSettingClick('email')">
            <div class="setting-icon">📧</div>
            <div class="setting-content">
              <div class="setting-title">邮箱绑定</div>
              <div class="setting-desc">用于接收系统通知和找回密码</div>
            </div>
            <span class="setting-arrow">›</span>
          </div>
          <div class="setting-item hover-light" @click="handleSettingClick('phone')">
            <div class="setting-icon">📱</div>
            <div class="setting-content">
              <div class="setting-title">手机绑定</div>
              <div class="setting-desc">用于接收验证码和重要通知</div>
            </div>
            <span class="setting-arrow">›</span>
          </div>
          <div class="setting-item hover-light" @click="handleSettingClick('2fa')">
            <div class="setting-icon">🛡️</div>
            <div class="setting-content">
              <div class="setting-title">两步验证</div>
              <div class="setting-desc">增强账户安全防护</div>
            </div>
            <span class="setting-arrow status-badge warning">未开启</span>
          </div>
        </div>
      </div>

      <!-- 最近活动 -->
      <div class="activity-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">📝 最近活动</h3>
        </div>
        <div class="activity-timeline">
          <div class="timeline-item" v-for="activity in recentActivities" :key="activity.id">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <div class="timeline-title">{{ activity.title }}</div>
              <div class="timeline-time">{{ activity.time }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 系统偏好 -->
      <div class="preferences-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">⚙️ 系统偏好</h3>
        </div>
        <div class="preferences-list">
          <div class="preference-item hover-light">
            <div class="preference-content">
              <div class="preference-title">深色模式</div>
              <div class="preference-desc">切换深色/浅色主题</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" :checked="themeStore.isDark" @change="toggleTheme">
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="preference-item hover-light">
            <div class="preference-content">
              <div class="preference-title">邮件通知</div>
              <div class="preference-desc">接收系统邮件通知</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="preferences.emailNotify">
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="preference-item hover-light">
            <div class="preference-content">
              <div class="preference-title">消息推送</div>
              <div class="preference-desc">接收实时消息推送</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" v-model="preferences.pushNotify">
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 编辑资料弹窗 -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showEditModal" class="modal-overlay" @click.self="showEditModal = false">
          <div class="edit-modal glass-card fade-in">
            <div class="modal-header">
              <h3>编辑资料</h3>
              <button class="close-btn" @click="showEditModal = false">×</button>
            </div>
            <form @submit.prevent="saveProfile" class="modal-body">
              <div class="form-group">
                <label class="form-label">姓名</label>
                <input v-model="editForm.name" type="text" class="form-control input-glow">
              </div>
              <div class="form-group">
                <label class="form-label">手机号</label>
                <input v-model="editForm.phone" type="tel" class="form-control input-glow">
              </div>
              <div class="form-group">
                <label class="form-label">邮箱</label>
                <input v-model="editForm.email" type="email" class="form-control input-glow">
              </div>
              <!-- 学生专属字段 -->
              <template v-if="userStore.user?.role === 'student'">
                <div class="form-group">
                  <label class="form-label">家庭住址</label>
                  <input v-model="editForm.address" type="text" class="form-control input-glow" placeholder="请输入家庭住址">
                </div>
                <div class="form-group">
                  <label class="form-label">生日</label>
                  <input v-model="editForm.birthday" type="date" class="form-control input-glow">
                </div>
                <div class="info-tip">
                  <span>⚠️</span> 班级和成绩由管理员统一管理，不可自行修改
                </div>
              </template>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="showEditModal = false">取消</button>
                <button type="submit" class="btn btn-primary">保存</button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>
    
    <!-- 修改密码弹窗 -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showPasswordModal" class="modal-overlay" @click.self="showPasswordModal = false">
          <div class="edit-modal glass-card fade-in">
            <div class="modal-header">
              <h3>修改密码</h3>
              <button class="close-btn" @click="showPasswordModal = false">×</button>
            </div>
            <form @submit.prevent="changePassword" class="modal-body">
              <div class="form-group">
                <label class="form-label">当前密码</label>
                <input v-model="passwordForm.oldPassword" type="password" class="form-control input-glow" required>
              </div>
              <div class="form-group">
                <label class="form-label">新密码</label>
                <input v-model="passwordForm.newPassword" type="password" class="form-control input-glow" required minlength="6">
              </div>
              <div class="form-group">
                <label class="form-label">确认新密码</label>
                <input v-model="passwordForm.confirmPassword" type="password" class="form-control input-glow" required>
              </div>
              <div class="password-strength">
                <div class="strength-bar">
                  <div class="strength-fill" :style="{ width: passwordStrength + '%' }" :class="strengthClass"></div>
                </div>
                <span class="strength-text">{{ strengthText }}</span>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="showPasswordModal = false">取消</button>
                <button type="submit" class="btn btn-primary" :disabled="!canChangePassword">确认修改</button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>
    
    <!-- 头像裁剪组件 -->
    <AvatarCropper 
      :visible="showAvatarCropper" 
      :current-avatar="userStore.user?.avatar"
      @close="showAvatarCropper = false"
      @save="handleAvatarSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useUserStore } from '../stores/user'
import { useThemeStore, useThemeTransition } from '../stores/theme'
import AvatarCropper from '../components/AvatarCropper.vue'

const userStore = useUserStore()
const themeStore = useThemeStore()
const { toggle: themeToggle } = useThemeStore() === null ? () => {} : useThemeTransition

const showEditModal = ref(false)
const showPasswordModal = ref(false)
const showAvatarCropper = ref(false)
const joinDays = ref(365)

const recentActivities = ref([
  { id: 1, title: '登录系统', time: '刚刚' },
  { id: 2, title: '修改个人信息', time: '2小时前' },
  { id: 3, title: '选课成功：数据结构', time: '1天前' },
  { id: 4, title: '成绩查询', time: '3天前' },
  { id: 5, title: '系统登录', time: '5天前' }
])

const preferences = reactive({
  emailNotify: true,
  pushNotify: true
})

const editForm = reactive({
  name: '',
  phone: '',
  email: '',
  address: '',
  birthday: ''
})

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const roleText = computed(() => {
  const role = userStore.user?.role
  switch (role) {
    case 'admin': return '系统管理员'
    case 'teacher': return '教师'
    case 'student': return '学生'
    default: return '未知角色'
  }
})

const passwordStrength = computed(() => {
  const pwd = passwordForm.newPassword
  if (!pwd) return 0
  let strength = 0
  if (pwd.length >= 6) strength += 25
  if (pwd.length >= 10) strength += 25
  if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength += 25
  if (/[0-9]/.test(pwd) && /[^a-zA-Z0-9]/.test(pwd)) strength += 25
  return strength
})

const strengthText = computed(() => {
  if (passwordStrength.value === 0) return '请输入密码'
  if (passwordStrength.value <= 25) return '弱'
  if (passwordStrength.value <= 50) return '较弱'
  if (passwordStrength.value <= 75) return '中等'
  return '强'
})

const strengthClass = computed(() => {
  if (passwordStrength.value <= 25) return 'weak'
  if (passwordStrength.value <= 50) return 'fair'
  if (passwordStrength.value <= 75) return 'good'
  return 'strong'
})

const canChangePassword = computed(() => {
  return passwordForm.oldPassword && 
         passwordForm.newPassword && 
         passwordForm.newPassword === passwordForm.confirmPassword &&
         passwordForm.newPassword.length >= 6
})

const handleSettingClick = (type: string) => {
  alert(`${type}设置功能开发中...`)
}

const toggleTheme = () => {
  themeStore.toggle()
}

const saveProfile = () => {
  // 更新用户信息
  if (userStore.user) {
    userStore.user.name = editForm.name
    userStore.user.phone = editForm.phone
    userStore.user.email = editForm.email
  }
  alert('资料保存成功')
  showEditModal.value = false
}

const changePassword = () => {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    alert('两次输入的密码不一致')
    return
  }
  alert('密码修改成功')
  showPasswordModal.value = false
  passwordForm.oldPassword = ''
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
}

const handleAvatarSave = (avatar: string) => {
  if (userStore.user) {
    userStore.user.avatar = avatar
  }
  alert('头像保存成功')
}

watch(showEditModal, (val) => {
  if (val && userStore.user) {
    editForm.name = userStore.user.name
    editForm.phone = userStore.user.phone || ''
    editForm.email = userStore.user.email || ''
    editForm.address = ''
    editForm.birthday = ''
  }
})

onMounted(() => {
  const createdAt = new Date(userStore.user?.createdAt || '2024-01-01')
  const now = new Date()
  joinDays.value = Math.floor((now.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24))
})
</script>

<style scoped>
.profile-container {
  padding: 1rem;
  position: relative;
  overflow: hidden;
}

.profile-header {
  position: relative;
  margin-bottom: 2rem;
  overflow: hidden;
  border-radius: var(--radius-xl);
}

.profile-cover {
  height: 120px;
  background: linear-gradient(135deg, var(--accent-500) 0%, var(--accent-700) 100%);
}

.profile-info {
  display: flex;
  align-items: flex-end;
  gap: 1.5rem;
  padding: 0 2rem 2rem;
  margin-top: -50px;
  position: relative;
}

.avatar-wrapper {
  position: relative;
  cursor: pointer;
  border-radius: 50%;
}

.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: var(--radius-xl);
  border: 4px solid var(--white);
  object-fit: cover;
  box-shadow: var(--shadow-lg);
  background: var(--white);
  transition: all 0.3s ease;
}

.avatar-wrapper:hover .profile-avatar {
  transform: scale(1.05);
}

.avatar-edit-overlay {
  position: absolute;
  inset: 0;
  border-radius: var(--radius-xl);
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.avatar-wrapper:hover .avatar-edit-overlay {
  opacity: 1;
}

.avatar-edit-overlay span {
  color: white;
  font-size: var(--text-sm);
  font-weight: 500;
}

.profile-details {
  flex: 1;
  padding-top: 50px;
}

.profile-name {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.profile-role {
  font-size: var(--text-sm);
  color: var(--accent-600);
  margin-bottom: 0.25rem;
  font-weight: 500;
}

.profile-email {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.edit-btn {
  margin-top: 30px;
}

.stats-grid {
  margin-bottom: 2rem;
}

.stat-card {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xl);
  color: var(--white);
  box-shadow: var(--shadow-md);
}

.stat-value {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.content-grid {
  margin-bottom: 2rem;
  gap: 1.5rem;
}

.info-card,
.settings-card,
.activity-card,
.preferences-card {
  padding: 0;
  border-radius: var(--radius-xl);
  overflow: hidden;
}

.card-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--glass-border);
  background: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.info-list {
  padding: 1rem 1.5rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid var(--glass-border);
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.info-value {
  font-size: var(--text-sm);
  color: var(--text-primary);
  font-weight: 500;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 500;
}

.status-badge.active {
  background: rgba(34, 197, 94, 0.1);
  color: var(--success-600);
}

.status-badge.warning {
  background: rgba(245, 158, 11, 0.1);
  color: var(--warning-600);
}

.settings-list {
  padding: 0.5rem;
}

.setting-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: var(--radius-lg);
  cursor: pointer;
}

.setting-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  background: var(--glass-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-lg);
}

.setting-content {
  flex: 1;
}

.setting-title {
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.setting-desc {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.setting-arrow {
  font-size: var(--text-xl);
  color: var(--text-tertiary);
}

.activity-timeline {
  padding: 1rem 1.5rem;
}

.timeline-item {
  display: flex;
  gap: 1rem;
  padding: 1rem 0;
  position: relative;
}

.timeline-item:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 30px;
  bottom: -10px;
  width: 2px;
  background: var(--glass-border);
}

.timeline-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent-500);
  flex-shrink: 0;
  margin-top: 4px;
}

.timeline-title {
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.timeline-time {
  font-size: var(--text-xs);
  color: var(--text-tertiary);
}

.preferences-list {
  padding: 0.5rem;
}

.preference-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-radius: var(--radius-lg);
}

.preference-title {
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.preference-desc {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.toggle-switch {
  position: relative;
  width: 50px;
  height: 28px;
  cursor: pointer;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: absolute;
  inset: 0;
  background: var(--primary-300);
  border-radius: var(--radius-full);
  transition: all 0.3s ease;
}

.toggle-slider::before {
  content: '';
  position: absolute;
  width: 22px;
  height: 22px;
  left: 3px;
  bottom: 3px;
  background: var(--white);
  border-radius: 50%;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-sm);
}

.toggle-switch input:checked + .toggle-slider {
  background: var(--accent-500);
}

.toggle-switch input:checked + .toggle-slider::before {
  transform: translateX(22px);
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.edit-modal {
  width: 90%;
  max-width: 450px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid var(--glass-border);
}

.modal-header h3 {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: var(--glass-bg);
  border-radius: var(--radius-full);
  font-size: var(--text-xl);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.close-btn:hover {
  background: rgba(239, 68, 68, 0.1);
  color: var(--error-500);
}

.modal-body {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
}

.info-tip {
  padding: 0.75rem 1rem;
  background: rgba(245, 158, 11, 0.1);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  color: var(--warning-600);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.password-strength {
  margin-bottom: 1.25rem;
}

.strength-bar {
  height: 4px;
  background: var(--primary-200);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.strength-fill {
  height: 100%;
  border-radius: var(--radius-full);
  transition: all 0.3s ease;
}

.strength-fill.weak {
  background: var(--error-500);
}

.strength-fill.fair {
  background: var(--warning-500);
}

.strength-fill.good {
  background: var(--accent-500);
}

.strength-fill.strong {
  background: var(--success-500);
}

.strength-text {
  font-size: var(--text-xs);
  color: var(--text-tertiary);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--glass-border);
  margin-top: 1rem;
}

@media (max-width: 1024px) {
  .profile-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .profile-details {
    padding-top: 0;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .profile-info {
    padding: 0 1rem 1.5rem;
  }
}
</style>

<style>
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .edit-modal,
.modal-leave-to .edit-modal {
  transform: scale(0.9) translateY(20px);
}
</style>