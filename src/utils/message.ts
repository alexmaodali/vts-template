import { ElMessage, type MessageOptions, type MessageType } from 'element-plus'

// 存储当前活跃的消息实例
let currentMessage: ReturnType<typeof ElMessage> | null = null

/**
 * 核心消息处理函数
 * @param type 消息类型
 * @param message 消息内容（字符串或配置对象）
 */
function createMessage(type: MessageType, message: string | Omit<MessageOptions, 'type'>): void {
  // 关闭前一个实例
  if (currentMessage) {
    currentMessage.close()
    currentMessage = null // 重置实例引用
  }

  // 处理参数：支持字符串或配置对象
  const options: MessageOptions = typeof message === 'string' ? { message, type } : { ...message, type }

  // 显示新消息并保存实例
  setTimeout(() => {
    currentMessage = ElMessage(options)
  }, 1)
}

// 暴露与 ElMessage 一致的调用接口
export const message = {
  /**
   * 成功消息
   * @param msg 消息内容（字符串或配置对象）
   */
  success: (msg: string | Omit<MessageOptions, 'type'>) => createMessage('success', msg),
  /**
   * 警告消息
   * @param msg 消息内容（字符串或配置对象）
   */
  warning: (msg: string | Omit<MessageOptions, 'type'>) => createMessage('warning', msg),
  /**
   * 信息消息
   * @param msg 消息内容（字符串或配置对象）
   */
  info: (msg: string | Omit<MessageOptions, 'type'>) => createMessage('info', msg),
  /**
   * 错误消息
   * @param msg 消息内容（字符串或配置对象）
   */
  error: (msg: string | Omit<MessageOptions, 'type'>) => createMessage('error', msg)
}

// 定义消息对象的类型（可选，用于导出类型）
export type MessageApi = typeof message

export default message
