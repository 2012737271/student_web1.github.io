<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="avatar-modal-overlay" @click.self="handleClose">
        <div class="avatar-modal glass-card">
          <div class="modal-header">
            <h3>更换头像</h3>
            <button class="close-btn" @click="handleClose">×</button>
          </div>
          
          <div class="modal-body">
            <div class="cropper-container">
              <div class="cropper-wrapper" v-if="imageUrl">
                <img 
                  ref="imageRef" 
                  :src="imageUrl" 
                  class="cropper-image"
                  @load="initCropper"
                >
                <div class="cropper-overlay">
                  <div class="cropper-guide"></div>
                </div>
              </div>
              
              <div class="upload-area" v-else @click="triggerUpload">
                <div class="upload-icon">
                  <svg viewBox="0 0 24 24" width="48" height="48">
                    <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                </div>
                <p>点击上传图片</p>
                <span>支持 JPG、PNG 格式，最大 5MB</span>
              </div>
            </div>
            
            <div class="preview-section" v-if="croppedImage">
              <h4>预览</h4>
              <div class="preview-list">
                <div class="preview-item">
                  <img :src="croppedImage" class="preview-avatar large">
                  <span>大头像</span>
                </div>
                <div class="preview-item">
                  <img :src="croppedImage" class="preview-avatar medium">
                  <span>中头像</span>
                </div>
                <div class="preview-item">
                  <img :src="croppedImage" class="preview-avatar small">
                  <span>小头像</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="modal-footer">
            <input 
              ref="fileInput"
              type="file"
              accept="image/jpeg,image/png"
              @change="handleFileChange"
              hidden
            >
            <button class="btn btn-secondary" @click="triggerUpload" v-if="imageUrl">
              重新选择
            </button>
            <button class="btn btn-primary" @click="handleSave" :disabled="!croppedImage">
              保存头像
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const props = defineProps<{
  visible: boolean
  currentAvatar?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'save', avatar: string): void
}>()

const fileInput = ref<HTMLInputElement>()
const imageRef = ref<HTMLImageElement>()
const imageUrl = ref('')
const croppedImage = ref('')
const cropper = ref<any>(null)

const triggerUpload = () => {
  fileInput.value?.click()
}

const handleFileChange = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  
  // 验证文件大小
  if (file.size > 5 * 1024 * 1024) {
    alert('图片大小不能超过 5MB')
    return
  }
  
  // 验证文件类型
  if (!['image/jpeg', 'image/png'].includes(file.type)) {
    alert('只支持 JPG、PNG 格式')
    return
    
    // 创建预览URL
    imageUrl.value = URL.createObjectURL(file)
    croppedImage.value = ''
  }
}

const initCropper = async () => {
  if (!imageRef.value) return
  
  // 简单的客户端裁剪实现
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const img = imageRef.value
  
  // 设置裁剪区域大小
  const size = Math.min(img.width, img.height)
  const x = (img.width - size) / 2
  const y = (img.height - size) / 2
  
  canvas.width = 200
  canvas.height = 200
  
  if (ctx) {
    ctx.drawImage(img, x, y, size, size, 0, 0, 200, 200)
    croppedImage.value = canvas.toDataURL('image/png')
  }
}

const handleSave = () => {
  if (croppedImage.value) {
    emit('save', croppedImage.value)
    handleClose()
  }
}

const handleClose = () => {
  imageUrl.value = ''
  croppedImage.value = ''
  emit('close')
}

watch(() => props.visible, (val) => {
  if (val && props.currentAvatar) {
    imageUrl.value = props.currentAvatar
    nextTick(() => {
      if (imageUrl.value.startsWith('data:')) {
        croppedImage.value = props.currentAvatar || ''
      }
    })
  }
})
</script>

<style scoped>
.avatar-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.avatar-modal {
  width: 90%;
  max-width: 500px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-2xl);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid var(--glass-border);
}

.modal-header h3 {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.close-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: var(--glass-bg);
  border-radius: var(--radius-full);
  font-size: var(--text-xl);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.close-btn:hover {
  background: rgba(239, 68, 68, 0.1);
  color: var(--error-500);
}

.modal-body {
  padding: 1.5rem;
}

.cropper-container {
  margin-bottom: 1.5rem;
}

.cropper-wrapper {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto;
  border-radius: var(--radius-full);
  overflow: hidden;
  border: 3px solid var(--glass-border);
}

.cropper-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cropper-overlay {
  position: absolute;
  inset: 0;
  border: 2px dashed var(--accent-400);
  border-radius: var(--radius-full);
  pointer-events: none;
}

.upload-area {
  width: 200px;
  height: 200px;
  margin: 0 auto;
  border: 2px dashed var(--glass-border);
  border-radius: var(--radius-full);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  background: var(--glass-bg);
}

.upload-area:hover {
  border-color: var(--accent-400);
  background: rgba(234, 179, 8, 0.05);
}

.upload-icon {
  color: var(--accent-400);
  margin-bottom: 0.5rem;
}

.upload-area p {
  font-size: var(--text-sm);
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.upload-area span {
  font-size: var(--text-xs);
  color: var(--text-tertiary);
}

.preview-section h4 {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 1rem;
  text-align: center;
}

.preview-list {
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.preview-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.preview-item span {
  font-size: var(--text-xs);
  color: var(--text-tertiary);
}

.preview-avatar {
  border-radius: var(--radius-full);
  border: 2px solid var(--glass-border);
  object-fit: cover;
}

.preview-avatar.large {
  width: 80px;
  height: 80px;
}

.preview-avatar.medium {
  width: 48px;
  height: 48px;
}

.preview-avatar.small {
  width: 32px;
  height: 32px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid var(--glass-border);
  background: rgba(255, 255, 255, 0.3);
}

/* 动画 */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .avatar-modal,
.modal-leave-to .avatar-modal {
  transform: scale(0.9) translateY(20px);
}
</style>
