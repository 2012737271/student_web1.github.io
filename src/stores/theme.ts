import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    isDark: localStorage.getItem('theme') === 'dark' || 
            (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  }),
  
  actions: {
    toggle() {
      this.isDark = !this.isDark
      this.apply()
    },
    
    apply() {
      if (this.isDark) {
        document.documentElement.setAttribute('data-theme', 'dark')
        localStorage.setItem('theme', 'dark')
      } else {
        document.documentElement.setAttribute('data-theme', 'light')
        localStorage.setItem('theme', 'light')
      }
    },
    
    init() {
      this.apply()
    }
  }
})

// 主题切换动画
export const useThemeTransition = () => {
  const themeStore = useThemeStore()
  const isTransitioning = ref(false)
  
  const transitionToDark = (callback?: () => void) => {
    if (isTransitioning.value) return
    isTransitioning.value = true
    
    const overlay = document.createElement('div')
    overlay.className = 'theme-transition-overlay'
    document.body.appendChild(overlay)
    
    // 强制重绘
    overlay.offsetHeight
    
    // 黑色扩散
    overlay.classList.add('expand')
    
    setTimeout(() => {
      callback?.()
      themeStore.apply()
      
      overlay.classList.remove('expand')
      overlay.classList.add('shrink')
      
      setTimeout(() => {
        overlay.remove()
        isTransitioning.value = false
      }, 200)
    }, 250)
  }
  
  const transitionToLight = (callback?: () => void) => {
    if (isTransitioning.value) return
    isTransitioning.value = true
    
    const overlay = document.createElement('div')
    overlay.className = 'theme-transition-overlay theme-light'
    document.body.appendChild(overlay)
    
    overlay.offsetHeight
    
    overlay.classList.add('expand')
    
    setTimeout(() => {
      callback?.()
      themeStore.apply()
      
      overlay.classList.remove('expand')
      overlay.classList.add('shrink')
      
      setTimeout(() => {
        overlay.remove()
        isTransitioning.value = false
      }, 200)
    }, 250)
  }
  
  const toggle = (callback?: () => void) => {
    if (themeStore.isDark) {
      transitionToLight(callback)
    } else {
      transitionToDark(callback)
    }
  }
  
  return {
    isTransitioning,
    toggle,
    transitionToDark,
    transitionToLight
  }
}
