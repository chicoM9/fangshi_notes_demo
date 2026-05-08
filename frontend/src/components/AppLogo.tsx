export default function AppLogo({ size = 32 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <img
        src="/fangshi-logo.svg"
        alt="方式笔记"
        width={size}
        height={size}
        className="flex-shrink-0"
        style={{ width: size, height: size }}
      />
      <span className="font-semibold text-lg text-heading tracking-tight">方式笔记</span>
    </div>
  )
}
