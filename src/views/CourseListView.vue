<template>
  <div class="list-container">
    <!-- 页面标题 -->
    <div class="page-header fade-in">
      <div class="page-title">
        <h1 class="title">课程管理</h1>
        <p class="subtitle">管理系统中的所有课程信息</p>
      </div>
      <div class="page-actions">
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input 
            v-model="searchQuery" 
            type="text" 
            class="form-control search-input" 
            placeholder="搜索课程名称/编码..."
          >
        </div>
        <button class="btn btn-secondary" @click="toggleFilter">
          <span>⚙️</span>
          <span>筛选</span>
        </button>
        <button class="btn btn-primary" @click="handleAdd">
          <span>➕</span>
          <span>添加课程</span>
        </button>
      </div>
    </div>

    <!-- 筛选面板 -->
    <div class="filter-panel glass-card" v-show="showFilter" style="animation: fadeIn 0.3s">
      <div class="filter-row">
        <div class="filter-item">
          <label class="form-label">开课学院</label>
          <select v-model="filters.department" class="form-control">
            <option value="">全部学院</option>
            <option v-for="dept in departmentOptions" :key="dept" :value="dept">{{ dept }}</option>
          </select>
        </div>
        <div class="filter-item">
          <label class="form-label">学期</label>
          <select v-model="filters.semester" class="form-control">
            <option value="">全部学期</option>
            <option v-for="sem in semesterOptions" :key="sem" :value="sem">{{ sem }}</option>
          </select>
        </div>
        <div class="filter-item">
          <label class="form-label">状态</label>
          <select v-model="filters.status" class="form-control">
            <option value="">全部状态</option>
            <option value="open">已开课</option>
            <option value="closed">已关闭</option>
            <option value="full">已满员</option>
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
        <span class="stat-number">{{ filteredCourses.length }}</span>
        <span class="stat-label">课程总数</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ openCount }}</span>
        <span class="stat-label">已开课</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ closedCount }}</span>
        <span class="stat-label">已关闭</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">{{ fullCount }}</span>
        <span class="stat-label">已满员</span>
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-container glass-card fade-in" style="animation-delay: 0.2s">
      <div class="table-header">
        <div class="table-title">
          <span>📋</span>
          <span>课程列表</span>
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
              <th>课程名称</th>
              <th>课程编码</th>
              <th>学分</th>
              <th>授课教师</th>
              <th>开课学院</th>
              <th>学期</th>
              <th>已选/上限</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="course in paginatedCourses" :key="course.id" class="fade-in">
              <td>
                <div class="course-info">
                  <div class="course-icon">📚</div>
                  <div class="course-name">{{ course.name }}</div>
                </div>
              </td>
              <td>
                <code class="course-code">{{ course.code }}</code>
              </td>
              <td>
                <span class="credit-badge">{{ course.credit }}学分</span>
              </td>
              <td>{{ course.teacher }}</td>
              <td>{{ course.department }}</td>
              <td>{{ course.semester }}</td>
              <td>
                <div class="progress-cell">
                  <div class="progress-bar">
                    <div 
                      class="progress-fill" 
                      :style="{ width: (course.currentStudents / course.maxStudents * 100) + '%' }"
                      :class="{ 'full': course.currentStudents >= course.maxStudents }"
                    ></div>
                  </div>
                  <span class="progress-text">{{ course.currentStudents }}/{{ course.maxStudents }}</span>
                </div>
              </td>
              <td>
                <span class="status-tag" :class="course.status">
                  {{ getStatusText(course.status) }}
                </span>
              </td>
              <td>
                <div class="action-buttons">
                  <button class="btn btn-sm btn-primary" @click="handleView(course)">
                    <span>👁️</span>
                  </button>
                  <button class="btn btn-sm btn-secondary" @click="handleEdit(course)">
                    <span>✏️</span>
                  </button>
                  <button class="btn btn-sm btn-danger" @click="handleDelete(course)">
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
          显示 {{ (currentPage - 1) * pageSize + 1 }} - {{ Math.min(currentPage * pageSize, filteredCourses.length) }} 
          共 {{ filteredCourses.length }} 条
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
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { mockCourses } from '../api/mockData'
import type { Course } from '../types'

const router = useRouter()

// 数据状态
const courses = ref<Course[]>([])
const searchQuery = ref('')
const showFilter = ref(false)

// 分页状态
const currentPage = ref(1)
const pageSize = ref(10)

// 筛选条件
const filters = ref({
  department: '',
  semester: '',
  status: ''
})

// 选项数据
const departmentOptions = ['计算机学院', '软件学院', '人工智能学院']
const semesterOptions = ['2024-2025-1', '2024-2025-2', '2025-2026-1']

// 计算属性
const filteredCourses = computed(() => {
  let result = courses.value
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(c => 
      c.name.toLowerCase().includes(query) || 
      c.code.toLowerCase().includes(query)
    )
  }
  
  if (filters.value.department) {
    result = result.filter(c => c.department === filters.value.department)
  }
  if (filters.value.semester) {
    result = result.filter(c => c.semester === filters.value.semester)
  }
  if (filters.value.status) {
    result = result.filter(c => c.status === filters.value.status)
  }
  
  return result
})

const paginatedCourses = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredCourses.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredCourses.value.length / pageSize.value)
})

const openCount = computed(() => courses.value.filter(c => c.status === 'open').length)
const closedCount = computed(() => courses.value.filter(c => c.status === 'closed').length)
const fullCount = computed(() => courses.value.filter(c => c.status === 'full').length)

// 方法
const loadData = () => {
  courses.value = mockCourses
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'open': return '已开课'
    case 'closed': return '已关闭'
    case 'full': return '已满员'
    default: return '未知'
  }
}

const handleAdd = () => router.push('/courses/add')
const handleView = (course: Course) => router.push(`/courses/${course.id}`)
const handleEdit = (course: Course) => router.push(`/courses/${course.id}/edit`)

const handleDelete = (course: Course) => {
  if (confirm(`确定要删除课程 ${course.name} 吗？`)) {
    courses.value = courses.value.filter(c => c.id !== course.id)
  }
}

const toggleFilter = () => { showFilter.value = !showFilter.value }
const applyFilters = () => { currentPage.value = 1; showFilter.value = false }
const resetFilters = () => { filters.value = { department: '', semester: '', status: '' }; currentPage.value = 1 }

const prevPage = () => { if (currentPage.value > 1) currentPage.value-- }
const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++ }

const exportData = () => alert('导出功能开发中...')
const refreshData = () => { loadData(); alert('数据已刷新') }

onMounted(() => { loadData() })
</script>

<style scoped>
.list-container { padding: 1rem; }

.page-header {
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;
  padding: 1.5rem; border-radius: var(--radius-xl); background: var(--glass-bg);
  backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border); box-shadow: var(--glass-shadow);
}

.page-title .title { font-size: var(--text-2xl); font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem; }
.page-title .subtitle { font-size: var(--text-sm); color: var(--text-secondary); }
.page-actions { display: flex; align-items: center; gap: 1rem; }

.search-box { position: relative; display: flex; align-items: center; }
.search-icon { position: absolute; left: 1rem; font-size: var(--text-lg); color: var(--text-tertiary); }
.search-input { padding-left: 3rem !important; min-width: 250px; }

.filter-panel {
  margin-bottom: 1.5rem; padding: 1.5rem; border-radius: var(--radius-xl);
  background: var(--glass-bg) !important; backdrop-filter: var(--glass-blur) !important;
  -webkit-backdrop-filter: var(--glass-blur) !important; border: 1px solid var(--glass-border) !important;
}

.filter-row { display: flex; align-items: flex-end; gap: 1rem; flex-wrap: wrap; }
.filter-item { flex: 1; min-width: 150px; }
.filter-actions { display: flex; gap: 0.5rem; margin-left: auto; }

.stats-bar {
  display: flex; align-items: center; gap: 2rem; margin-bottom: 1.5rem; padding: 1rem 1.5rem;
  border-radius: var(--radius-xl); background: var(--glass-bg); backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur); border: 1px solid var(--glass-border);
}

.stat-item { display: flex; flex-direction: column; align-items: center; gap: 0.25rem; }
.stat-number { font-size: var(--text-xl); font-weight: 600; color: var(--text-primary); }
.stat-label { font-size: var(--text-xs); color: var(--text-secondary); }

.table-container {
  border-radius: var(--radius-xl); overflow: hidden; border: 1px solid var(--glass-border);
  background: var(--glass-bg) !important; backdrop-filter: var(--glass-blur) !important;
  -webkit-backdrop-filter: var(--glass-blur) !important;
}

.table-header {
  display: flex; align-items: center; justify-content: space-between; padding: 1.5rem;
  border-bottom: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.3);
}

.table-title { display: flex; align-items: center; gap: 0.5rem; font-size: var(--text-lg); font-weight: 600; color: var(--text-primary); }
.table-actions { display: flex; gap: 0.5rem; }
.table-wrapper { overflow-x: auto; }

.table { width: 100%; border-collapse: collapse; background: transparent; }
.table th { padding: 1rem; text-align: left; font-weight: 600; color: var(--text-secondary); font-size: var(--text-sm); border-bottom: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.3); }
.table td { padding: 1rem; border-bottom: 1px solid var(--glass-border); }
.table tbody tr:hover { background: rgba(255, 255, 255, 0.2); }

.course-info { display: flex; align-items: center; gap: 0.75rem; }
.course-icon { width: 36px; height: 36px; border-radius: var(--radius-md); background: var(--glass-bg); display: flex; align-items: center; justify-content: center; }
.course-name { font-weight: 500; color: var(--text-primary); }
.course-code { padding: 0.25rem 0.5rem; border-radius: var(--radius-sm); background: var(--glass-bg); font-size: var(--text-sm); color: var(--accent-600); }

.credit-badge { padding: 0.25rem 0.75rem; border-radius: var(--radius-full); background: rgba(234, 179, 8, 0.1); color: var(--accent-600); font-size: var(--text-xs); font-weight: 500; }

.progress-cell { display: flex; align-items: center; gap: 0.5rem; }
.progress-bar { width: 60px; height: 6px; border-radius: var(--radius-full); background: var(--primary-200); overflow: hidden; }
.progress-fill { height: 100%; border-radius: var(--radius-full); background: var(--success-500); transition: width 0.3s ease; }
.progress-fill.full { background: var(--error-500); }
.progress-text { font-size: var(--text-xs); color: var(--text-secondary); }

.status-tag { padding: 0.25rem 0.75rem; border-radius: var(--radius-full); font-size: var(--text-xs); font-weight: 500; }
.status-tag.open { background: rgba(34, 197, 94, 0.1); color: var(--success-600); }
.status-tag.closed { background: rgba(100, 116, 139, 0.1); color: var(--primary-600); }
.status-tag.full { background: rgba(239, 68, 68, 0.1); color: var(--error-600); }

.action-buttons { display: flex; gap: 0.5rem; }

.table-footer { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.5rem; border-top: 1px solid var(--glass-border); background: rgba(255, 255, 255, 0.3); }
.pagination { display: flex; align-items: center; gap: 1rem; }
.page-number { font-size: var(--text-sm); color: var(--text-secondary); }

@media (max-width: 1024px) {
  .page-header { flex-direction: column; gap: 1rem; }
  .page-actions { flex-wrap: wrap; }
  .search-input { min-width: 200px; }
  .filter-row { flex-direction: column; align-items: stretch; }
  .stats-bar { flex-wrap: wrap; gap: 1rem; }
  .table-header { flex-direction: column; gap: 1rem; }
}

@media (max-width: 640px) {
  .list-container { padding: 0.5rem; }
  .search-input { min-width: 150px; }
  .stats-bar { justify-content: center; }
  .table-footer { flex-direction: column; gap: 1rem; }
}
</style>

<style>
.btn-sm { padding: 0.5rem 1rem !important; font-size: var(--text-xs) !important; }
</style>