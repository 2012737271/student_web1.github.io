<template>
  <div class="form-container">
    <!-- 页面标题 -->
    <div class="page-header fade-in">
      <div class="page-title">
        <button class="back-btn" @click="goBack">
          <span>←</span>
        </button>
        <div>
          <h1 class="title">{{ isEdit ? '编辑学生' : '添加学生' }}</h1>
          <p class="subtitle">{{ isEdit ? '修改学生信息' : '填写学生基本信息' }}</p>
        </div>
      </div>
    </div>

    <!-- 表单卡片 -->
    <div class="form-card glass-card fade-in" style="animation-delay: 0.1s">
      <form @submit.prevent="handleSubmit">
        <div class="form-section">
          <h3 class="section-title">基本信息</h3>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label required">姓名</label>
              <input v-model="form.name" type="text" class="form-control" placeholder="请输入学生姓名" required>
            </div>
            <div class="form-group">
              <label class="form-label required">学号</label>
              <input v-model="form.studentId" type="text" class="form-control" placeholder="请输入学号" required :disabled="isEdit">
            </div>
            <div class="form-group">
              <label class="form-label required">性别</label>
              <select v-model="form.gender" class="form-control" required>
                <option value="">请选择性别</option>
                <option value="male">男</option>
                <option value="female">女</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label required">出生日期</label>
              <input v-model="form.birthday" type="date" class="form-control" required>
            </div>
            <div class="form-group">
              <label class="form-label required">年级</label>
              <select v-model="form.grade" class="form-control" required>
                <option value="">请选择年级</option>
                <option v-for="g in grades" :key="g" :value="g">{{ g }}级</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label required">专业</label>
              <select v-model="form.major" class="form-control" required>
                <option value="">请选择专业</option>
                <option v-for="m in majors" :key="m" :value="m">{{ m }}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label required">班级</label>
              <input v-model="form.class" type="text" class="form-control" placeholder="请输入班级" required>
            </div>
            <div class="form-group">
              <label class="form-label required">状态</label>
              <select v-model="form.status" class="form-control" required>
                <option value="active">在读</option>
                <option value="inactive">休学</option>
                <option value="graduated">毕业</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3 class="section-title">联系方式</h3>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label required">手机号码</label>
              <input v-model="form.phone" type="tel" class="form-control" placeholder="请输入手机号码" required>
            </div>
            <div class="form-group">
              <label class="form-label required">电子邮箱</label>
              <input v-model="form.email" type="email" class="form-control" placeholder="请输入电子邮箱" required>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3 class="section-title">其他信息</h3>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">头像URL</label>
              <input v-model="form.avatar" type="url" class="form-control" placeholder="请输入头像URL">
            </div>
          </div>
        </div>

        <!-- 头像预览 -->
        <div class="avatar-preview" v-if="form.avatar">
          <img :src="form.avatar" alt="头像预览" class="avatar-preview-img">
          <span class="avatar-preview-label">头像预览</span>
        </div>

        <!-- 操作按钮 -->
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" @click="goBack">取消</button>
          <button type="submit" class="btn btn-primary" :disabled="submitting">
            <span v-if="!submitting">{{ isEdit ? '保存修改' : '添加学生' }}</span>
            <div v-else class="spinner"></div>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mockStudents } from '../api/mockData'
import type { Student } from '../types'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)
const submitting = ref(false)

const grades = ['2024', '2023', '2022', '2021', '2020']
const majors = ['计算机科学与技术', '软件工程', '人工智能', '数据科学', '网络工程']

const form = reactive<Partial<Student>>({
  name: '',
  studentId: '',
  gender: 'male',
  birthday: '',
  phone: '',
  email: '',
  major: '',
  class: '',
  grade: 2024,
  status: 'active',
  avatar: ''
})

const loadData = () => {
  if (isEdit.value) {
    const student = mockStudents.find(s => s.id === route.params.id)
    if (student) {
      Object.assign(form, student)
    }
  }
}

const goBack = () => router.back()

const handleSubmit = async () => {
  if (!form.name || !form.studentId || !form.phone || !form.email) {
    alert('请填写所有必填项')
    return
  }
  
  submitting.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert(isEdit.value ? '修改成功' : '添加成功')
    router.push('/students')
  } catch (error) {
    alert('操作失败，请重试')
  } finally {
    submitting.value = false
  }
}

onMounted(() => { loadData() })
</script>

<style scoped>
.form-container { padding: 1rem; max-width: 900px; margin: 0 auto; }

.page-header { margin-bottom: 1.5rem; }

.page-title { display: flex; align-items: center; gap: 1rem; }

.back-btn {
  width: 40px; height: 40px; border: none; background: var(--glass-bg); backdrop-filter: var(--glass-blur);
  border-radius: var(--radius-lg); cursor: pointer; font-size: var(--text-lg); color: var(--text-primary);
  transition: all var(--transition-fast); display: flex; align-items: center; justify-content: center;
}

.back-btn:hover { background: rgba(255, 255, 255, 0.5); transform: translateX(-4px); }

.title { font-size: var(--text-2xl); font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem; }
.subtitle { font-size: var(--text-sm); color: var(--text-secondary); }

.form-card { padding: 2rem; border-radius: var(--radius-xl); background: var(--glass-bg) !important; backdrop-filter: var(--glass-blur) !important; -webkit-backdrop-filter: var(--glass-blur) !important; border: 1px solid var(--glass-border) !important; }

.form-section { margin-bottom: 2rem; }

.section-title { font-size: var(--text-lg); font-weight: 600; color: var(--text-primary); margin-bottom: 1.5rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--glass-border); }

.form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }

.form-group { margin-bottom: 0; }

.form-label { display: block; margin-bottom: 0.5rem; font-size: var(--text-sm); font-weight: 500; color: var(--text-secondary); }

.form-label.required::after { content: ' *'; color: var(--error-500); }

.avatar-preview { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; margin-top: 1.5rem; padding: 1.5rem; border-radius: var(--radius-lg); background: var(--glass-bg); border: 1px solid var(--glass-border); }

.avatar-preview-img { width: 80px; height: 80px; border-radius: var(--radius-full); object-fit: cover; border: 2px solid var(--glass-border); }

.avatar-preview-label { font-size: var(--text-sm); color: var(--text-secondary); }

.form-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--glass-border); }

@media (max-width: 640px) {
  .form-grid { grid-template-columns: 1fr; }
  .form-card { padding: 1.5rem; }
}
</style>