import type { Student, Teacher, Course, DashboardStats } from '../types'

export const mockStudents: Student[] = [
  {
    id: 's1',
    name: '李晓明',
    studentId: '2024001',
    gender: 'male',
    birthday: '2005-03-15',
    phone: '13800138001',
    email: 'lixiaoming@student.edu.cn',
    major: '计算机科学与技术',
    class: '计科2401',
    grade: 2024,
    status: 'active',
    address: '北京市海淀区',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    createdAt: '2024-09-01'
  },
  {
    id: 's2',
    name: '王小红',
    studentId: '2024002',
    gender: 'female',
    birthday: '2005-06-20',
    phone: '13800138002',
    email: 'wangxiaohong@student.edu.cn',
    major: '软件工程',
    class: '软工2401',
    grade: 2024,
    status: 'active',
    address: '上海市浦东新区',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    createdAt: '2024-09-01'
  },
  {
    id: 's3',
    name: '张建国',
    studentId: '2023003',
    gender: 'male',
    birthday: '2004-11-08',
    phone: '13800138003',
    email: 'zhangjianguo@student.edu.cn',
    major: '人工智能',
    class: '智能2301',
    grade: 2023,
    status: 'active',
    address: '广州市天河区',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    createdAt: '2023-09-01'
  }
]

export const mockTeachers: Teacher[] = [
  {
    id: 't1',
    name: '张伟强',
    teacherId: 'T001',
    gender: 'male',
    phone: '13900139001',
    email: 'zhangweiqiang@teacher.edu.cn',
    department: '计算机学院',
    title: '教授',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    createdAt: '2020-08-01'
  },
  {
    id: 't2',
    name: '李晓梅',
    teacherId: 'T002',
    gender: 'female',
    phone: '13900139002',
    email: 'lixiaomei@teacher.edu.cn',
    department: '软件学院',
    title: '副教授',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    createdAt: '2021-08-01'
  },
  {
    id: 't3',
    name: '王建国',
    teacherId: 'T003',
    gender: 'male',
    phone: '13900139003',
    email: 'wangjianguo@teacher.edu.cn',
    department: '人工智能学院',
    title: '讲师',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    createdAt: '2022-08-01'
  }
]

export const mockCourses: Course[] = [
  {
    id: 'c1',
    name: '数据结构',
    code: 'CS101',
    credit: 4,
    teacher: '张伟强',
    department: '计算机学院',
    semester: '2024-2025-1',
    maxStudents: 60,
    currentStudents: 45,
    status: 'open',
    description: '学习基本的数据结构和算法',
    createdAt: '2024-07-01'
  },
  {
    id: 'c2',
    name: '数据库原理',
    code: 'CS102',
    credit: 3,
    teacher: '李晓梅',
    department: '软件学院',
    semester: '2024-2025-1',
    maxStudents: 50,
    currentStudents: 48,
    status: 'full',
    description: '学习关系数据库设计和SQL语言',
    createdAt: '2024-07-01'
  },
  {
    id: 'c3',
    name: '机器学习',
    code: 'AI101',
    credit: 3,
    teacher: '王建国',
    department: '人工智能学院',
    semester: '2024-2025-1',
    maxStudents: 40,
    currentStudents: 35,
    status: 'open',
    description: '学习机器学习基础理论和实践',
    createdAt: '2024-07-01'
  }
]

export const dashboardStats: DashboardStats = {
  totalStudents: 1568,
  totalTeachers: 128,
  totalCourses: 89,
  activeUsers: 234
}

export function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
