import axios from 'axios'
import type { LoginForm, ApiResponse, User, Student, Teacher, Course } from '../types'

const API_BASE = 'http://localhost:3000'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 用户认证
export async function login(form: LoginForm): Promise<ApiResponse<{ user: User; token: string }>> {
  try {
    // 先根据用户名查找用户
    const response = await api.get(`/users`, {
      params: {
        username: form.username
      }
    })
    
    const users = response.data
    if (users.length > 0) {
      const user = users[0]
      // 验证密码
      if (user.password !== form.password) {
        throw new Error('用户名或密码错误')
      }
      // 如果选择了角色，验证角色是否匹配
      if (form.role && user.role !== form.role) {
        throw new Error('角色不匹配，请选择正确的登录身份')
      }
      const { password, ...userWithoutPassword } = user
      return {
        code: 200,
        message: '登录成功',
        data: {
          user: userWithoutPassword as User,
          token: `token-${user.id}-${Date.now()}`
        },
        success: true
      }
    } else {
      throw new Error('用户名或密码错误')
    }
  } catch (error: any) {
    throw new Error(error.message || '登录失败')
  }
}

export async function logout(): Promise<ApiResponse> {
  return Promise.resolve({
    code: 200,
    message: '退出成功',
    data: null,
    success: true
  })
}

export async function getUserInfo(id: string): Promise<ApiResponse<User>> {
  try {
    const response = await api.get(`/users/${id}`)
    const { password, ...user } = response.data
    return {
      code: 200,
      message: '获取用户信息成功',
      data: user as User,
      success: true
    }
  } catch (error) {
    throw new Error('获取用户信息失败')
  }
}

export async function updateUser(id: string, data: Partial<User>): Promise<ApiResponse<User>> {
  try {
    const response = await api.patch(`/users/${id}`, data)
    const { password, ...user } = response.data
    return {
      code: 200,
      message: '更新成功',
      data: user as User,
      success: true
    }
  } catch (error) {
    throw new Error('更新失败')
  }
}

export async function changePassword(userId: string, oldPassword: string, newPassword: string): Promise<ApiResponse> {
  try {
    const response = await api.get(`/users/${userId}`)
    const user = response.data
    
    if (user.password !== oldPassword) {
      throw new Error('原密码错误')
    }
    
    await api.patch(`/users/${userId}`, { password: newPassword })
    return {
      code: 200,
      message: '密码修改成功',
      data: null,
      success: true
    }
  } catch (error: any) {
    throw new Error(error.message || '密码修改失败')
  }
}

// 学生管理
export async function getStudents(params?: any): Promise<ApiResponse<Student[]>> {
  try {
    const response = await api.get('/students', { params })
    return {
      code: 200,
      message: '获取成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('获取学生列表失败')
  }
}

export async function getStudent(id: string): Promise<ApiResponse<Student>> {
  try {
    const response = await api.get(`/students/${id}`)
    return {
      code: 200,
      message: '获取成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('获取学生信息失败')
  }
}

export async function createStudent(data: Partial<Student>): Promise<ApiResponse<Student>> {
  try {
    const response = await api.post('/students', data)
    return {
      code: 200,
      message: '创建成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('创建失败')
  }
}

export async function updateStudent(id: string, data: Partial<Student>): Promise<ApiResponse<Student>> {
  try {
    const response = await api.patch(`/students/${id}`, data)
    return {
      code: 200,
      message: '更新成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('更新失败')
  }
}

export async function deleteStudent(id: string): Promise<ApiResponse> {
  try {
    await api.delete(`/students/${id}`)
    return {
      code: 200,
      message: '删除成功',
      data: null,
      success: true
    }
  } catch (error) {
    throw new Error('删除失败')
  }
}

// 教师管理
export async function getTeachers(params?: any): Promise<ApiResponse<Teacher[]>> {
  try {
    const response = await api.get('/teachers', { params })
    return {
      code: 200,
      message: '获取成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('获取教师列表失败')
  }
}

export async function getTeacher(id: string): Promise<ApiResponse<Teacher>> {
  try {
    const response = await api.get(`/teachers/${id}`)
    return {
      code: 200,
      message: '获取成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('获取教师信息失败')
  }
}

export async function createTeacher(data: Partial<Teacher>): Promise<ApiResponse<Teacher>> {
  try {
    const response = await api.post('/teachers', data)
    return {
      code: 200,
      message: '创建成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('创建失败')
  }
}

export async function updateTeacher(id: string, data: Partial<Teacher>): Promise<ApiResponse<Teacher>> {
  try {
    const response = await api.patch(`/teachers/${id}`, data)
    return {
      code: 200,
      message: '更新成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('更新失败')
  }
}

export async function deleteTeacher(id: string): Promise<ApiResponse> {
  try {
    await api.delete(`/teachers/${id}`)
    return {
      code: 200,
      message: '删除成功',
      data: null,
      success: true
    }
  } catch (error) {
    throw new Error('删除失败')
  }
}

// 课程管理
export async function getCourses(params?: any): Promise<ApiResponse<Course[]>> {
  try {
    const response = await api.get('/courses', { params })
    return {
      code: 200,
      message: '获取成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('获取课程列表失败')
  }
}

export async function getCourse(id: string): Promise<ApiResponse<Course>> {
  try {
    const response = await api.get(`/courses/${id}`)
    return {
      code: 200,
      message: '获取成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('获取课程信息失败')
  }
}

export async function createCourse(data: Partial<Course>): Promise<ApiResponse<Course>> {
  try {
    const response = await api.post('/courses', data)
    return {
      code: 200,
      message: '创建成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('创建失败')
  }
}

export async function updateCourse(id: string, data: Partial<Course>): Promise<ApiResponse<Course>> {
  try {
    const response = await api.patch(`/courses/${id}`, data)
    return {
      code: 200,
      message: '更新成功',
      data: response.data,
      success: true
    }
  } catch (error) {
    throw new Error('更新失败')
  }
}

export async function deleteCourse(id: string): Promise<ApiResponse> {
  try {
    await api.delete(`/courses/${id}`)
    return {
      code: 200,
      message: '删除成功',
      data: null,
      success: true
    }
  } catch (error) {
    throw new Error('删除失败')
  }
}

// 统计接口
export async function getDashboardStats(): Promise<ApiResponse<any>> {
  try {
    const [students, teachers, courses] = await Promise.all([
      api.get('/students'),
      api.get('/teachers'),
      api.get('/courses')
    ])
    
    return {
      code: 200,
      message: '获取成功',
      data: {
        totalStudents: students.data.length,
        totalTeachers: teachers.data.length,
        totalCourses: courses.data.length,
        activeUsers: Math.floor((students.data.length + teachers.data.length) * 0.8)
      },
      success: true
    }
  } catch (error) {
    throw new Error('获取统计数据失败')
  }
}

export default api
