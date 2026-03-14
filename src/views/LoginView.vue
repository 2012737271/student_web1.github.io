<template>
  <div class="login-wrapper">
    <!-- 背景装饰 -->
    <div class="color"></div>
    <div class="color"></div>
    <div class="color"></div>
    
    <!-- 浮动方块 -->
    <div class="box">
      <div class="square" style="--i: 0;"></div>
      <div class="square" style="--i: 1;"></div>
      <div class="square" style="--i: 2;"></div>
      <div class="square" style="--i: 3;"></div>
      <div class="square" style="--i: 4;"></div>
      
      <!-- 登录表单 -->
      <div class="container">
        <div class="form">
          <h2>学生成绩管理系统</h2>
          
          <!-- 角色选择 -->
          <div class="role-selector">
            <div 
              v-for="role in roles" 
              :key="role.value"
              class="role-item"
              :class="{ active: form.role === role.value }"
              @click="form.role = role.value"
            >
              <span class="role-icon">{{ role.icon }}</span>
              <span class="role-name">{{ role.name }}</span>
            </div>
          </div>
          
          <form @submit.prevent="handleLogin">
            <div class="inputBox">
              <input 
                v-model="form.username" 
                type="text" 
                placeholder="请输入用户名"
                required
              >
            </div>
            
            <div class="inputBox">
              <input 
                v-model="form.password" 
                :type="showPassword ? 'text' : 'password'" 
                placeholder="请输入密码"
                required
              >
              <button type="button" class="toggle-pwd" @click="showPassword = !showPassword">
                {{ showPassword ? '🔓' : '🔒' }}
              </button>
            </div>
            
            <div class="options">
              <label class="remember">
                <input v-model="form.remember" type="checkbox">
                <span>记住我</span>
              </label>
              <a href="#" class="forget">忘记密码？</a>
            </div>
            
            <div class="inputBox">
              <input 
                type="submit" 
                :value="loading ? '登录中...' : '登录'" 
                :disabled="loading"
              >
            </div>
          </form>
          
          <!-- 其他登录方式 -->
          <div class="other-login">
            <p>其他登录方式</p>
            <div class="social-login">
              <button type="button" class="social-btn" @click="socialLogin('phone')">
                <span>📱</span> 手机验证码
              </button>
              <button type="button" class="social-btn" @click="socialLogin('email')">
                <span>📧</span> 邮箱登录
              </button>
            </div>
          </div>
          
          <p class="hint">管理员: admin | 教师: teacher | 学生: student</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { login } from '../api/auth'
import type { LoginForm } from '../types'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const showPassword = ref(false)

const roles = [
  { value: 'admin' as const, name: '管理员', icon: '👑' },
  { value: 'teacher' as const, name: '教师', icon: '👨‍🏫' },
  { value: 'student' as const, name: '学生', icon: '👨‍🎓' }
]

const form = reactive<LoginForm>({
  username: 'admin',
  password: '123456',
  role: 'admin',
  remember: false
})

const handleLogin = async () => {
  if (!form.username || !form.password) {
    alert('请输入用户名和密码')
    return
  }
  
  loading.value = true
  try {
    const res = await login(form)
    const { user, token } = res.data
    
    userStore.setUser(user)
    userStore.setToken(token, form.remember)
    
    router.push('/dashboard')
  } catch (error: any) {
    alert(error.message || '登录失败，请检查用户名和密码')
  } finally {
    loading.value = false
  }
}

const socialLogin = (type: string) => {
  alert(`${type === 'phone' ? '手机验证码' : '邮箱登录'}功能开发中...`)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;700;900&display=swap');

.login-wrapper {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  background: linear-gradient(to bottom, #1a1a2e, #16213e, #0f3460);
}

.color {
  position: absolute;
  filter: blur(150px);
}

.color:nth-child(1) {
  top: -350px;
  left: -100px;
  width: 600px;
  height: 600px;
  background: #ff359b;
  animation: colorMove1 15s ease-in-out infinite;
}

.color:nth-child(2) {
  bottom: -150px;
  right: 100px;
  width: 500px;
  height: 500px;
  background: #fffd87;
  animation: colorMove2 12s ease-in-out infinite;
}

.color:nth-child(3) {
  bottom: 50px;
  left: 100px;
  width: 300px;
  height: 300px;
  background: #17e2af;
  animation: colorMove3 10s ease-in-out infinite;
}

@keyframes colorMove1 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(50px, 50px); }
}

@keyframes colorMove2 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-30px, 30px); }
}

@keyframes colorMove3 {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(20px, -30px); }
}

.box {
  position: relative;
}

.square {
  position: absolute;
  backdrop-filter: blur(5px);
  box-shadow: 0 25px 45px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  animation: animate 10s linear infinite;
  animation-delay: calc(0.2s * var(--i));
}

@keyframes animate {
  0%, 100% { transform: translateY(-40px); }
  50% { transform: translateY(40px); }
}

.square:nth-child(1) {
  top: -50px;
  right: -60px;
  width: 100px;
  height: 100px;
}

.square:nth-child(2) {
  top: 150px;
  left: -100px;
  width: 120px;
  height: 120px;
  z-index: 2;
}

.square:nth-child(3) {
  bottom: 50px;
  right: -60px;
  width: 80px;
  height: 80px;
  z-index: 2;
}

.square:nth-child(4) {
  bottom: -80px;
  left: 100px;
  width: 50px;
  height: 50px;
}

.square:nth-child(5) {
  top: -80px;
  left: 140px;
  width: 60px;
  height: 60px;
}

.container {
  position: relative;
  width: 420px;
  min-height: 500px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  backdrop-filter: blur(10px);
  box-shadow: 0 25px 45px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  margin: 50px auto;
}

.form {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 30px 40px;
}

.form h2 {
  position: relative;
  color: #fff;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 1px;
  margin-bottom: 30px;
  text-align: center;
}

.form h2::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: -10px;
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #ff359b, #fffd87);
  border-radius: 2px;
}

/* 角色选择器 */
.role-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.role-item {
  flex: 1;
  padding: 12px 8px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 25px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.role-item:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-3px);
}

.role-item.active {
  background: linear-gradient(135deg, #ff359b, #fffd87);
  border-color: transparent;
  box-shadow: 0 5px 15px rgba(255, 53, 155, 0.4);
}

.role-item.active .role-name {
  color: #1a1a2e;
  font-weight: 600;
}

.role-icon {
  font-size: 20px;
}

.role-name {
  font-size: 12px;
  color: #fff;
}

.inputBox {
  width: 100%;
  margin-top: 15px;
  position: relative;
}

.inputBox input {
  width: 100%;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  outline: none;
  padding: 12px 20px;
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 14px;
  letter-spacing: 1px;
  color: #fff;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.inputBox input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.inputBox input:focus {
  background: rgba(255, 255, 255, 0.25);
  box-shadow: 0 5px 20px rgba(255, 53, 155, 0.3);
}

.inputBox input[type="submit"] {
  background: linear-gradient(135deg, #ff359b, #ff359b);
  color: #fff;
  max-width: 120px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 10px;
  padding: 12px 25px;
}

.inputBox input[type="submit"]:hover {
  background: linear-gradient(135deg, #ff5aa7, #ff359b);
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(255, 53, 155, 0.5);
}

.inputBox input[type="submit"]:disabled {
  background: #666;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.toggle-pwd {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.3s;
}

.toggle-pwd:hover {
  opacity: 1;
}

.options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
}

.remember {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.remember input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.forget {
  color: #fffd87;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s;
}

.forget:hover {
  color: #ff359b;
}

/* 其他登录方式 */
.other-login {
  margin-top: 25px;
  text-align: center;
}

.other-login > p {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  margin-bottom: 15px;
  position: relative;
}

.other-login > p::before,
.other-login > p::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 60px;
  height: 1px;
  background: rgba(255, 255, 255, 0.3);
}

.other-login > p::before {
  left: 0;
}

.other-login > p::after {
  right: 0;
}

.social-login {
  display: flex;
  gap: 10px;
}

.social-btn {
  flex: 1;
  padding: 10px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.social-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

.hint {
  margin-top: 20px;
  text-align: center;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
}

/* 响应式 */
@media (max-width: 480px) {
  .container {
    width: 95%;
    margin: 20px auto;
    padding: 0 10px;
  }
  
  .form {
    padding: 20px;
  }
  
  .role-selector {
    flex-direction: column;
  }
  
  .social-login {
    flex-direction: column;
  }
  
  .square {
    display: none;
  }
}
</style>
