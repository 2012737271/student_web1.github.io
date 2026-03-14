<template>
  <div class="dashboard-container">
    <!-- 背景光效 -->
    <div class="floating-orb floating-orb-1"></div>
    <div class="floating-orb floating-orb-2"></div>
    <div class="floating-orb floating-orb-3"></div>
    
    <!-- 页面标题 -->
    <div class="page-header glass-card card-glow fade-in">
      <div class="page-title">
        <h1 class="title">数据看板</h1>
        <p class="subtitle">实时监控系统运行状态和数据指标</p>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary btn-glow">
          <span>📊</span>
          <span>导出报表</span>
        </button>
        <button class="btn btn-primary btn-glow" @click="refreshData">
          <span>🔄</span>
          <span>刷新数据</span>
        </button>
      </div>
    </div>
    
    <!-- 统计卡片 -->
    <div class="stats-grid grid-4 fade-in" style="animation-delay: 0.1s">
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg">
          <span>👥</span>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.totalStudents }}</div>
          <div class="stat-label">学生总数</div>
          <div class="stat-change positive">
            <span>↑ 12.5%</span>
            <span>较上月</span>
          </div>
        </div>
      </div>
      
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg-2">
          <span>👨‍🏫</span>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.totalTeachers }}</div>
          <div class="stat-label">教师总数</div>
          <div class="stat-change positive">
            <span>↑ 8.3%</span>
            <span>较上月</span>
          </div>
        </div>
      </div>
      
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg-3">
          <span>📚</span>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.totalCourses }}</div>
          <div class="stat-label">课程总数</div>
          <div class="stat-change positive">
            <span>↑ 5.2%</span>
            <span>较上月</span>
          </div>
        </div>
      </div>
      
      <div class="stat-card glass-card card-glow hover-light">
        <div class="stat-icon gradient-bg-4">
          <span>🟢</span>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.activeUsers }}</div>
          <div class="stat-label">在线用户</div>
          <div class="stat-change positive">
            <span>↑ 15.7%</span>
            <span>较昨日</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 图表区域 -->
    <div class="charts-grid grid-2 fade-in" style="animation-delay: 0.2s">
      <!-- 用户增长趋势 -->
      <div class="chart-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">📈 用户增长趋势</h3>
          <div class="time-selector">
            <button 
              v-for="t in ['week', 'month', 'year']" 
              :key="t"
              :class="['time-btn', { active: timeRange === t }]"
              @click="timeRange = t"
            >
              {{ t === 'week' ? '本周' : t === 'month' ? '本月' : '本年' }}
            </button>
          </div>
        </div>
        <div class="chart-placeholder">
          <div class="fake-chart">
            <div class="chart-bar" style="height: 60%"></div>
            <div class="chart-bar" style="height: 80%"></div>
            <div class="chart-bar" style="height: 45%"></div>
            <div class="chart-bar" style="height: 90%"></div>
            <div class="chart-bar" style="height: 70%"></div>
            <div class="chart-bar" style="height: 85%"></div>
            <div class="chart-bar" style="height: 95%"></div>
          </div>
          <div class="chart-labels">
            <span>周一</span>
            <span>周二</span>
            <span>周三</span>
            <span>周四</span>
            <span>周五</span>
            <span>周六</span>
            <span>周日</span>
          </div>
        </div>
      </div>
      
      <!-- 课程分布 -->
      <div class="chart-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">🎯 课程分布</h3>
        </div>
        <div class="chart-placeholder">
          <div class="donut-chart">
            <div class="donut-segment" style="--p:35;--c:#eab308"></div>
            <div class="donut-segment" style="--p:25;--c:#f97316;--o:0.3s"></div>
            <div class="donut-segment" style="--p:20;--c:#22c55e;--o:0.6s"></div>
            <div class="donut-segment" style="--p:12;--c:#0ea5e9;--o:0.9s"></div>
            <div class="donut-segment" style="--p:8;--c:#a855f7;--o:1.2s"></div>
          </div>
          <div class="donut-legend">
            <div class="legend-item"><span class="legend-color" style="background:#eab308"></span>计算机科学 35%</div>
            <div class="legend-item"><span class="legend-color" style="background:#f97316"></span>软件工程 25%</div>
            <div class="legend-item"><span class="legend-color" style="background:#22c55e"></span>人工智能 20%</div>
            <div class="legend-item"><span class="legend-color" style="background:#0ea5e9"></span>数据科学 12%</div>
            <div class="legend-item"><span class="legend-color" style="background:#a855f7"></span>网络工程 8%</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 更多图表 -->
    <div class="charts-grid grid-2 fade-in" style="animation-delay: 0.3s">
      <!-- 专业分布 -->
      <div class="chart-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">🎓 学生专业分布</h3>
        </div>
        <div class="chart-placeholder">
          <div class="polar-area">
            <div class="polar-segment" style="--i:0"></div>
            <div class="polar-segment" style="--i:1"></div>
            <div class="polar-segment" style="--i:2"></div>
            <div class="polar-segment" style="--i:3"></div>
            <div class="polar-segment" style="--i:4"></div>
          </div>
        </div>
      </div>
      
      <!-- 成绩变化 -->
      <div class="chart-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">📉 平均成绩变化</h3>
        </div>
        <div class="chart-placeholder">
          <div class="line-chart">
            <svg viewBox="0 0 300 100" class="chart-svg">
              <polyline 
                fill="none" 
                stroke="#eab308" 
                stroke-width="3"
                points="0,80 50,60 100,70 150,40 200,50 250,30 300,20"
              />
              <circle cx="0" cy="80" r="4" fill="#eab308"/>
              <circle cx="50" cy="60" r="4" fill="#eab308"/>
              <circle cx="100" cy="70" r="4" fill="#eab308"/>
              <circle cx="150" cy="40" r="4" fill="#eab308"/>
              <circle cx="200" cy="50" r="4" fill="#eab308"/>
              <circle cx="250" cy="30" r="4" fill="#eab308"/>
              <circle cx="300" cy="20" r="4" fill="#eab308"/>
            </svg>
          </div>
          <div class="chart-labels">
            <span>9月</span>
            <span>10月</span>
            <span>11月</span>
            <span>12月</span>
            <span>1月</span>
            <span>2月</span>
            <span>3月</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 数据表格和快捷操作 -->
    <div class="bottom-grid grid-2 fade-in" style="animation-delay: 0.4s">
      <!-- 最新活动 -->
      <div class="activity-card glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">📝 最新活动</h3>
          <button class="btn btn-sm btn-secondary">查看全部</button>
        </div>
        <div class="activity-list">
          <div class="activity-item hover-light" v-for="activity in recentActivities" :key="activity.id">
            <div class="activity-icon">{{ activity.icon }}</div>
            <div class="activity-content">
              <div class="activity-title">{{ activity.title }}</div>
              <div class="activity-time">{{ activity.time }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 快捷操作 -->
      <div class="quick-actions glass-card card-glow">
        <div class="card-header">
          <h3 class="card-title">⚡ 快捷操作</h3>
        </div>
        <div class="actions-grid">
          <button class="action-card hover-light" @click="quickAction('addStudent')">
            <div class="action-icon gradient-bg">👨‍🎓</div>
            <div class="action-text">添加学生</div>
          </button>
          <button class="action-card hover-light" @click="quickAction('addTeacher')">
            <div class="action-icon gradient-bg-2">👨‍🏫</div>
            <div class="action-text">添加教师</div>
          </button>
          <button class="action-card hover-light" @click="quickAction('addCourse')">
            <div class="action-icon gradient-bg-3">📚</div>
            <div class="action-text">添加课程</div>
          </button>
          <button class="action-card hover-light" @click="quickAction('generateReport')">
            <div class="action-icon gradient-bg-4">📊</div>
            <div class="action-text">生成报表</div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import type { DashboardStats } from '../types'

const router = useRouter()
const userStore = useUserStore()

const timeRange = ref('week')

const stats = ref<DashboardStats>({
  totalStudents: 128,
  totalTeachers: 32,
  totalCourses: 56,
  activeUsers: 89
})

const recentActivities = ref([
  { id: 1, icon: '👨‍🎓', title: '新学生注册', time: '5分钟前' },
  { id: 2, icon: '📚', title: '新课程创建：数据结构', time: '15分钟前' },
  { id: 3, icon: '👨‍🏫', title: '教师信息更新', time: '30分钟前' },
  { id: 4, icon: '📊', title: '月度报表生成', time: '1小时前' },
  { id: 5, icon: '🟢', title: '系统备份完成', time: '2小时前' }
])

const quickAction = (action: string) => {
  switch (action) {
    case 'addStudent':
      router.push('/students/add')
      break
    case 'addTeacher':
      router.push('/teachers/add')
      break
    case 'addCourse':
      router.push('/courses/add')
      break
    case 'generateReport':
      alert('报表生成功能开发中...')
      break
  }
}

const refreshData = () => {
  alert('数据已刷新')
}
</script>

<style scoped>
.dashboard-container {
  padding: 1.5rem;
  position: relative;
  min-height: 100vh;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  border-radius: var(--radius-xl);
}

.page-title .title {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.page-title .subtitle {
  color: var(--text-secondary);
  margin: 0.5rem 0 0;
}

.page-actions {
  display: flex;
  gap: 0.75rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}

.stat-card {
  padding: 1.5rem;
  border-radius: var(--radius-xl);
  display: flex;
  gap: 1rem;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  color: var(--text-secondary);
  font-size: var(--text-sm);
  margin-top: 0.25rem;
}

.stat-change {
  display: flex;
  gap: 0.5rem;
  font-size: var(--text-xs);
  margin-top: 0.5rem;
}

.stat-change.positive {
  color: #22c55e;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 1024px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

.chart-card {
  padding: 1.5rem;
  border-radius: var(--radius-xl);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.card-title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.time-selector {
  display: flex;
  gap: 0.25rem;
  background: var(--bg-secondary);
  padding: 0.25rem;
  border-radius: var(--radius-md);
}

.time-btn {
  padding: 0.375rem 0.75rem;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--text-sm);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s;
}

.time-btn.active {
  background: var(--accent-500);
  color: white;
}

.chart-placeholder {
  height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

/* 模拟柱状图 */
.fake-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 150px;
  gap: 8px;
  padding: 0 10px;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(180deg, var(--accent-500) 0%, var(--accent-400) 100%);
  border-radius: 4px 4px 0 0;
  transition: height 0.5s ease;
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  margin-top: 0.5rem;
}

/* 甜甜圈图 */
.donut-chart {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 0 auto;
  border-radius: 50%;
  background: conic-gradient(
    #eab308 0% 35%,
    #f97316 35% 60%,
    #22c55e 60% 80%,
    #0ea5e9 80% 92%,
    #a855f7 92% 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
}

.donut-chart::before {
  content: '';
  width: 80px;
  height: 80px;
  background: var(--bg-primary);
  border-radius: 50%;
  position: absolute;
}

.donut-legend {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

/* 极坐标图 */
.polar-area {
  width: 180px;
  height: 180px;
  margin: 0 auto;
  position: relative;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    #eab308 0deg 72deg,
    #f97316 72deg 144deg,
    #22c55e 144deg 216deg,
    #0ea5e9 216deg 288deg,
    #a855f7 288deg 360deg
  );
}

.polar-area::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background: var(--bg-primary);
  border-radius: 50%;
}

/* 折线图 */
.line-chart {
  flex: 1;
  display: flex;
  align-items: flex-end;
}

.chart-svg {
  width: 100%;
  height: 100%;
}

.bottom-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

@media (max-width: 1024px) {
  .bottom-grid {
    grid-template-columns: 1fr;
  }
}

.activity-card,
.quick-actions {
  padding: 1.5rem;
  border-radius: var(--radius-xl);
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  border-radius: var(--radius-lg);
  transition: all 0.3s;
  cursor: pointer;
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.activity-title {
  font-weight: 500;
  color: var(--text-primary);
}

.activity-time {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.action-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem;
  border: none;
  background: var(--bg-secondary);
  border-radius: var(--radius-xl);
  cursor: pointer;
  transition: all 0.3s;
}

.action-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.action-text {
  font-weight: 500;
  color: var(--text-primary);
}
</style>
