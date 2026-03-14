<template>
  <div class="list-container">
    <!-- 页面标题 -->
    <div class="page-header fade-in">
      <div class="page-title">
        <h1 class="title">学生管理</h1>
        <p class="subtitle">管理系统中的所有学生信息</p>
      </div>
      <div class="page-actions">
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input 
            v-model="searchQuery" 
            type="text" 
            class="form-control search-input" 
            placeholder="搜索学生姓名/学号..."
          >
        </div>
        <button class="btn btn-secondary" @click="toggleFilter">
          <span>⚙️</span>
          <span>筛选</span>
        </button>
        <button class="btn btn-primary" @click="handleAdd">
          <span>➕</span>
          <span>添加学生</span>
        </button>
      </div>
    </div>

    <!-- 筛选面板 -->
    <div class="filter-panel glass-card" v-show="showFilter" style="animation: fadeIn 0.3s">
      <div class="filter-row">
        <div class="filter-item">
          <label class="form-label">年级</label>
          <select v-model="filters.grade" class="form-control">
            <option value="">全部年级</option>
            <option v-for="grade in gradeOptions" :key="grade" :value="grade">{{ grade }}级</option>
          </select>
        </div>
        <div class="filter-item">
          <label class="form-label">专业</label>
          <select v-model="filters.major" class="form-control">
            <option value="">全部专业</option>
            <option v-for="major in majorOptions" :key="major" :value="major">{{ major }}</option>
          </select>
        </div>
        <div class="filter-item">
          <label class="form-label">状态</label>
          <select v-model="filters.status" class="form-control">
            <option value="">全部状态</option>
            <option value="active">在读</option>
            <option value="inactive">休学</option>
            <option value="graduated">毕业</option>
          </select>
        </div>
        <div class="filter-actions">
          <button class="btn btn-secondary" @click="resetFilters">重置</button>
          <button class="btn btn-primary" @click="applyFilters">应用</button>
        </div>
      </div>
    </div>

    <!-- 统计信息 -->
    <div class="stats-bar fade-in" style="animation-delay: 0.1s">
      <div class="stat-item">
        <span class="stat-number">{{ filteredStudents.length }}</span>
        <span class="stat-label">学生总数</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ activeCount }}</span>
        <span class="stat-label">在读</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ inactiveCount }}</span>
        <span class="stat-label">休学</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ graduatedCount }}</span>
        <span class="stat-label">毕业</span>
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-container glass-card fade-in" style="animation-delay: 0.2s">
      <div class="table-header">
        <div class="table-title">
          <span>📋</span>
          <span>学生列表</span>
        </div>
        <div class="table-actions">
          <button class="btn btn-sm btn-secondary" @click="exportData">
            <span>📤</span>
            <span>导出</span>
          </button>
          <button class="btn btn-sm btn-secondary" @click="refreshData">
            <span>🔄</span>
            <span>刷新</span>
          </button>
        </div>
      </div>
      
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th width="50">
                <input type="checkbox" v-model="selectAll" @change="toggleSelectAll">
              </th>
              <th width="60">头像</th>
              <th>姓名</th>
              <th>学号</th>
              <th>性别</th>
              <th>年级</th>
              <th>专业</th>
              <th>班级</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in paginatedStudents" :key="student.id" class="fade-in">
              <td>
                <input type="checkbox" v-model="selectedStudents" :value="student.id">
              </td>
              <td>
                <img :src="student.avatar" alt="头像" class="avatar avatar-sm">
              </td>
              <td>
                <div class="user-info">
                  <div class="user-name">{{ student.name }}</div>
                </div>
              </td>
              <td>{{ student.studentId }}</td>
              <td>
                <span class="gender-tag" :class="student.gender">
                  {{ student.gender === 'male' ? '男' : '女' }}
                </span>
              </td>
              <td>{{ student.grade }}级</td>
              <td>{{ student.major }}</td>
              <td>{{ student.class }}</td>
              <td>
                <span class="status-tag" :class="student.status">
                  {{ getStatusText(student.status) }}
                </span>
              </td>
              <td>
                <div class="action-buttons">
                  <button class="btn btn-sm btn-primary" @click="handleView(student)">
                    <span>👁️</span>
                  </button>
                  <button class="btn btn-sm btn-secondary" @click="handleEdit(student)">
                    <span>✏️</span>
                  </button>
                  <button class="btn btn-sm btn-danger" @click="handleDelete(student)">
                    <span>🗑️</span>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- 分页 -->
      <div class="table-footer">
        <div class="pagination-info">
          显示 {{ (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredStudents.length) }} 
          共 {{ filteredStudents.length }} 条
        </div>
        <div class="pagination">
          <button class="btn btn-sm btn-secondary" @click="prevPage" :disabled="currentPage === 1">
            <span>◀</span>
          </button>
          <span class="page-number">{{ currentPage }} / {{ totalPages }}</span>
          <button class="btn btn-sm btn-secondary" @click="nextPage" :disabled="currentPage === totalPages">
            <span>▶</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 批量操作栏 -->
    <div class="batch-actions glass-card" v-show="selectedStudents.length > 0">
      <span>已选择 {{ selectedStudents.length }} 项</span>
      <div class="batch-buttons">
        <button class="btn btn-sm btn-secondary" @click="batchExport">批量导出</button>
        <button class="btn btn-sm btn-warning" @click="batchDeactivate">批量停用</button>
        <button class="btn btn-sm btn-danger" @click="batchDelete">批量删除</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { mockStudents } from '../api/mockData'
import type { Student } from '../types'

const router = useRouter()

// 数据状态
const students = ref<Student[]>([])
const searchQuery = ref('')
const showFilter = ref(false)
const selectedStudents = ref<string[]>([])
const selectAll = ref(false)

// 分页状态
const currentPage = ref(1)
const pageSize = ref(10)

// 筛选条件
const filters = ref({
  grade: '',
  major: '',
  status: ''
})

// 选项数据
const gradeOptions = ['2024', '2023', '2022', '2021']
const majorOptions = ['计算机科学与技术', '软件工程', '人工智能', '数据科学']

// 计算属性
const filteredStudents = computed(() => {
  let result = students.value
  
  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(s => 
      s.name.toLowerCase().includes(query) || 
      s.studentId.toLowerCase().includes(query)
    )
  }
  
  // 筛选条件
  if (filters.value.grade) {
    result = result.filter(s => s.grade.toString() === filters.value.grade)
  }
  if (filters.value.major) {
    result = result.filter(s => s.major === filters.value.major)
  }
  if (filters.value.status) {
    result = result.filter(s => s.status === filters.value.status)
  }
  
  return result
})

const paginatedStudents = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredStudents.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredStudents.value.length / pageSize.value)
})

const activeCount = computed(() => {
  return students.value.filter(s => s.status === 'active').length
})

const inactiveCount = computed(() => {
  return students.value.filter(s => s.status === 'inactive').length
})

const graduatedCount = computed(() => {
  return students.value.filter(s => s.status === 'graduated').length
})

// 方法
const loadData = () => {
  students.value = mockStudents
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'active': return '在读'
    case 'inactive': return '休学'
    case 'graduated': return '毕业'
    default: return '未知'
  }
}

const handleAdd = () => {
  router.push('/students/add')
}

const handleView = (student: Student) => {
  router.push(`/students/${student.id}`)
}

const handleEdit = (student: Student) => {
  router.push(`/students/${student.id}/edit`)
}

const handleDelete = (student: Student) => {
  if (confirm(`确定要删除学生 ${student.name} 吗？`)) {
    students.value = students.value.filter(s => s.id !== student.id)
  }
}

const toggleFilter = () => {
  showFilter.value = !showFilter.value
}

const applyFilters = () => {
  currentPage.value = 1
  showFilter.value = false
}

const resetFilters = () => {
  filters.value = { grade: '', major: '', status: '' }
  currentPage.value = 1
}

const toggleSelectAll = () => {
  if (selectAll.value) {
    selectedStudents.value = paginatedStudents.value.map(s => s.id)
  } else {
    selectedStudents.value = []
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const exportData = () => {
  alert('导出功能开发中...')
}

const refreshData = () => {
  loadData()
  alert('数据已刷新')
}

const batchExport = () => {
  alert(`批量导出 ${selectedStudents.value.length} 条数据`)
}

const batchDeactivate = () => {
  if (confirm(`确定要停用 ${selectedStudents.value.length} 个学生账户吗？`)) {
    alert('批量停用功能开发中...')
  }
}

const batchDelete = () => {
  if (confirm(`确定要删除 ${selectedStudents.value.length} 个学生吗？`)) {
    students.value = students.value.filter(s => !selectedStudents.value.includes(s.id))
    selectedStudents.value = []
  }
}

// 监听选中变化
watch(() => selectedStudents.value.length, (length) => {
  selectAll.value = length === paginatedStudents.value.length
})

import { watch } from 'vue'

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.list-container {
  padding: 1rem;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  border-radius: var(--radius-xl);
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
}

.page-title .title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.page-title .subtitle {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.page-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 1rem;
  font-size: var(--text-lg);
  color: var(--text-tertiary);
}

.search-input {
  padding-left: 3rem !important;
  min-width: 250px;
}

.filter-panel {
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  border-radius: var(--radius-xl);
  background: var(--glass-bg) !important;
  backdrop-filter: var(--glass-blur) !important;
  -webkit-backdrop-filter: var(--glass-blur) !important;
  border: 1px solid var(--glass-border) !important;
}

.filter-row {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-item {
  flex: 1;
  min-width: 150px;
}

.filter-actions {
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
}

.stats-bar {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
  padding: 1rem 1.5rem;
  border-radius: var(--radius-xl);
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.stat-number {
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--text-primary);
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.table-container {
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg) !important;
  backdrop-filter: var(--glass-blur) !important;
  -webkit-backdrop-filter: var(--glass-blur) !important;
}

.table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid var(--glass-border);
  background: rgba(255, 255, 255, 0.3);
}

.table-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.table-actions {
  display: flex;
  gap: 0.5rem;
}

.table-wrapper {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: transparent;
}

.table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  border-bottom: 1px solid var(--glass-border);
  background: rgba(255, 255, 255, 0.3);
}

.table td {
  padding: 1rem;
  border-bottom: 1px solid var(--glass-border);
}

.table tbody tr:hover {
  background: rgba(255, 255, 255, 0.2);
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.user-name {
  font-weight: 500;
  color: var(--text-primary);
}

.gender-tag {
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 500;
}

.gender-tag.male {
  background: rgba(59, 130, 246, 0.1);
  color: var(--info-600);
}

.gender-tag.female {
  background: rgba(236, 72, 153, 0.1);
  color: var(--error-500);
}

.status-tag {
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 500;
}

.status-tag.active {
  background: rgba(34, 197, 94, 0.1);
  color: var(--success-600);
}

.status-tag.inactive {
  background: rgba(245, 158, 11, 0.1);
  color: var(--warning-600);
}

.status-tag.graduated {
  background: rgba(100, 116, 139, 0.1);
  color: var(--primary-600);
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--glass-border);
  background: rgba(255, 255, 255, 0.3);
}

.pagination {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.page-number {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.batch-actions {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-radius: var(--radius-xl);
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-xl);
  z-index: 100;
}

.batch-buttons {
  display: flex;
  gap: 0.5rem;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .page-header {
    flex-direction: column;
    gap: 1rem;
  }
  
  .page-actions {
    flex-wrap: wrap;
  }
  
  .search-input {
    min-width: 200px;
  }
  
  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }
  
  .stats-bar {
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .table-header {
    flex-direction: column;
    gap: 1rem;
  }
}

@media (max-width: 640px) {
  .list-container {
    padding: 0.5rem;
  }
  
  .search-input {
    min-width: 150px;
  }
  
  .stats-bar {
    justify-content: center;
    text-align: center;
  }
  
  .table-footer {
    flex-direction: column;
    gap: 1rem;
  }
  
  .batch-actions {
    flex-direction: column;
    gap: 0.75rem;
    bottom: 1rem;
    left: 1rem;
    right: 1rem;
    transform: none;
  }
}
</style>

<style>
/* 覆盖全局样式 */
.btn-sm {
  padding: 0.5rem 1rem !important;
  font-size: var(--text-xs) !important;
}
</style>