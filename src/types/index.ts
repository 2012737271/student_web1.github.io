export interface User {
  id: string
  username: string
  role: 'admin' | 'teacher' | 'student'
  name: string
  avatar?: string
  email?: string
  phone?: string
  status: 'active' | 'inactive'
  createdAt: string
}

export interface Student {
  id: string
  name: string
  studentId: string
  gender: 'male' | 'female'
  birthday: string
  phone: string
  email: string
  major: string
  class: string
  grade: number
  status: 'active' | 'inactive' | 'graduated'
  avatar?: string
  address?: string
  createdAt: string
}

export interface Teacher {
  id: string
  name: string
  teacherId: string
  gender: 'male' | 'female'
  phone: string
  email: string
  department: string
  title: string
  status: 'active' | 'inactive' | 'retired'
  avatar?: string
  createdAt: string
}

export interface Course {
  id: string
  name: string
  code: string
  credit: number
  teacher: string
  department: string
  semester: string
  maxStudents: number
  currentStudents: number
  status: 'open' | 'closed' | 'full'
  description?: string
  createdAt: string
}

export interface LoginForm {
  username: string
  password: string
  role: 'admin' | 'teacher' | 'student'
  remember?: boolean
}

export interface DashboardStats {
  totalStudents: number
  totalTeachers: number
  totalCourses: number
  activeUsers: number
}

export interface MenuItem {
  id: string
  name: string
  path: string
  icon: string
  children?: MenuItem[]
  roles?: ('admin' | 'teacher' | 'student')[]
}

export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  success: boolean
}
