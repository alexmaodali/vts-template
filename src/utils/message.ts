import { ElMessage, type MessageOptions, type MessageType } from 'element-plus'

// 存储当前活跃的消息实例
let currentMessage: ReturnType<typeof ElMessage> | null = null

// 定义全局默认类名（所有消息都带这个类）
const DEFAULT_GLOBAL_CLASS = 'custom-message'

// 定义类型专属类名映射
const TYPE_SPECIFIC_CLASSES: Record<MessageType, string> = {
  success: 'custom-message--success',
  warning: 'custom-message--warning',
  info   : 'custom-message--info',
  error  : 'custom-message--error',
  primary: 'custom-message--primary'
}

/**
 * 合并类名（处理用户自定义类名 + 默认类名）
 * @param defaultClasses 默认类名列表
 * @param customClass 用户传入的自定义类名
 * @returns 合并后的类名字符串
 */
function mergeClassNames(
  defaultClasses: string[],
  customClass?: string | string[]
): string {
  // 处理用户传入的类名（支持字符串/数组）
  const customClasses = Array.isArray(customClass) 
    ? customClass 
    : customClass ? [customClass] : []
  
  // 合并并去重
  const allClasses = [...defaultClasses, ...customClasses]
  return [...new Set(allClasses)].join(' ')
}

/**
 * 核心消息处理函数
 * @param type 消息类型
 * @param message 消息内容（字符串或配置对象）
 */
function createMessage(type: MessageType, message: string | Omit<MessageOptions, 'type'>): void {
  // 关闭前一个实例
  if (currentMessage) {
    currentMessage.close()
    currentMessage = null
  }

  // 处理基础参数
  const baseOptions: MessageOptions = typeof message === 'string' 
    ? { message, type } 
    : { ...message, type }

  // 合并默认类名 + 类型专属类名 + 用户自定义类名
  const defaultClasses = [DEFAULT_GLOBAL_CLASS, TYPE_SPECIFIC_CLASSES[type]]
  baseOptions.customClass = mergeClassNames(defaultClasses, baseOptions.customClass)

  // 显示新消息
  setTimeout(() => {
    currentMessage = ElMessage(baseOptions)
  }, 1)
}

// 暴露调用接口（可选：补充 primary 方法，保持与 MessageType 一致）
export const message = {
  success: (msg: string | Omit<MessageOptions, 'type'>) => createMessage('success', msg),
  warning: (msg: string | Omit<MessageOptions, 'type'>) => createMessage('warning', msg),
  info   : (msg: string | Omit<MessageOptions, 'type'>) => createMessage('info', msg),
  error  : (msg: string | Omit<MessageOptions, 'type'>) => createMessage('error', msg),
  primary: (msg: string | Omit<MessageOptions, 'type'>) => createMessage('primary', msg)
}

export type MessageApi = typeof message
export default message
