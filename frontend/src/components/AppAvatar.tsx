export type AvatarFrame = 'none' | 'soft-square' | 'circle' | 'dark-square'

interface AppAvatarProps {
  size?: number
  frame?: AvatarFrame
  className?: string
}

/**
 * AppAvatar — 统一头像组件
 *
 * 使用 /fangshi-logo.svg（透明背景矢量图），
 * 彻底避免 PNG 白底在圆形裁切中露出白色方块边缘的问题。
 *
 * frame 选项：
 * - "soft-square"（默认）: 白色圆角方形容器 + 阴影
 * - "dark-square": 墨绿色圆角外框 + 浅色内底，高对比度
 * - "circle": 浅绿色圆形背景
 * - "none": 原始 img 标签
 */
export default function AppAvatar({ size = 48, frame = 'soft-square', className = '' }: AppAvatarProps) {
  const innerSize = Math.round(size * 0.72)

  if (frame === 'none') {
    return (
      <img
        src="/fangshi-logo.svg"
        alt="方式"
        className={`flex-shrink-0 ${className}`}
        style={{ width: size, height: size }}
      />
    )
  }

  if (frame === 'circle') {
    return (
      <div
        className={`flex-shrink-0 bg-mint-50 rounded-full flex items-center justify-center ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src="/fangshi-logo.svg"
          alt="方式"
          className="object-contain"
          style={{ width: innerSize, height: innerSize }}
        />
      </div>
    )
  }

  if (frame === 'dark-square') {
    const innerPad = Math.round(size * 0.18)
    const innerBox = size - innerPad * 2
    return (
      <div
        className={`flex-shrink-0 rounded-xl p-0.5 ${className}`}
        style={{ width: size, height: size, backgroundColor: '#263A33' }}
      >
        <div
          className="w-full h-full rounded-[10px] flex items-center justify-center"
          style={{ backgroundColor: '#F4FAF4' }}
        >
          <img
            src="/fangshi-logo.svg"
            alt="方式"
            className="object-contain"
            style={{ width: innerBox, height: innerBox }}
          />
        </div>
      </div>
    )
  }

  // soft-square (default)
  return (
    <div
      className={`flex-shrink-0 bg-white rounded-2xl shadow-sm flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/fangshi-logo.svg"
        alt="方式"
        className="object-contain"
        style={{ width: innerSize, height: innerSize }}
      />
    </div>
  )
}
