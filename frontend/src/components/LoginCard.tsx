import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLogo from './AppLogo'
import { store } from '../data/store'

export default function LoginCard() {
  const navigate = useNavigate()
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    setError('')
    if (!account.trim()) {
      setError('账号不能为空')
      return
    }
    if (!password.trim()) {
      setError('密码不能为空')
      return
    }
    const ok = store.login(account)
    if (ok) {
      if (store.isOnboardingDone()) {
        navigate('/home')
      } else {
        navigate('/onboarding')
      }
    } else {
      setError('登录失败，请重试')
    }
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl shadow-sm border border-border p-8">
          <div className="flex justify-center mb-6">
            <AppLogo size={48} />
          </div>

          <h2 className="text-xl font-semibold text-heading text-center mb-2">欢迎回来</h2>
          <p className="text-sm text-text-secondary text-center mb-6">登录你的方式笔记</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">账号</label>
              <input
                className="input-field"
                placeholder="请输入账号"
                value={account}
                onChange={(e) => {
                  setAccount(e.target.value)
                  setError('')
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">密码</label>
              <input
                className="input-field"
                type="password"
                placeholder="请输入密码"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError('')
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            <button className="btn-primary w-full" onClick={handleLogin}>
              登录
            </button>
          </div>

          <div className="flex items-center justify-between mt-4">
            <button
              className="text-sm text-text-secondary hover:text-mint-600 transition-colors"
              onClick={() => navigate('/onboarding')}
            >
              注册
            </button>
            <button className="text-sm text-text-secondary/60 hover:text-mint-600 transition-colors">
              忘记密码
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-center text-xs text-text-secondary/40 mt-6">
          <img src="/fangshi-logo.svg" alt="" width={16} height={16} className="opacity-40" />
          <span>方式笔记 — 智能学习笔记工具</span>
        </div>
      </div>
    </div>
  )
}
