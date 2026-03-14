import { ref } from 'vue'

// 主题切换动画效果
export const useThemeTransition = () => {
  const isTransitioning = ref(false)
  
  // B站式主题切换 - 黑色扩散效果
  const transitionToDark = (callback: () => void) => {
    if (isTransitioning.value) return
    isTransitioning.value = true
    
    // 创建遮罩元素
    const overlay = document.createElement('div')
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: #000;
      z-index: 9999;
      transform: scale(0);
      border-radius: 50%;
      transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    `
    document.body.appendChild(overlay)
    
    // 从中心扩散
    requestAnimationFrame(() => {
      overlay.style.transform = 'scale(2.5)'
      
      setTimeout(() => {
        callback()
        overlay.style.transform = 'scale(0)'
        overlay.style.opacity = '0'
        overlay.style.transition = 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease'
        
        setTimeout(() => {
          overlay.remove()
          isTransitioning.value = false
        }, 200)
      }, 250)
    })
  }
  
  // 亮色主题切换
  const transitionToLight = (callback: () => void) => {
    if (isTransitioning.value) return
    isTransitioning.value = true
    
    const overlay = document.createElement('div')
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: #fff;
      z-index: 9999;
      transform: scale(0);
      border-radius: 50%;
    `
    document.body.appendChild(overlay)
    
    requestAnimationFrame(() => {
      overlay.style.transform = 'scale(2.5)'
      overlay.style.transition = 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
      
      setTimeout(() => {
        callback()
        overlay.style.transform = 'scale(0)'
        overlay.style.opacity = '0'
        overlay.style.transition = 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease'
        
        setTimeout(() => {
          overlay.remove()
          isTransitioning.value = false
        }, 200)
      }, 250)
    })
  }
  
  const toggle = (isDark: boolean, callback: () => void) => {
    if (isDark) {
      transitionToDark(callback)
    } else {
      transitionToLight(callback)
    }
  }
  
  return {
    isTransitioning,
    toggle,
    transitionToDark,
    transitionToLight
  }
}
