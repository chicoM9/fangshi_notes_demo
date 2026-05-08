import { useState } from 'react'
import { Play, Pause, StopCircle, Mic } from 'lucide-react'

type SessionState = 'idle' | 'recording' | 'paused' | 'ended'

export default function SessionControl() {
  const [state, setState] = useState<SessionState>('idle')

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="bg-white rounded-2xl shadow-lg border border-border p-3 flex items-center gap-2">
        {state === 'idle' && (
          <button
            className="flex items-center gap-2 btn-primary !py-2 !px-4"
            onClick={() => setState('recording')}
          >
            <Mic size={16} />
            <span className="text-sm">开始录制</span>
          </button>
        )}

        {state === 'recording' && (
          <>
            <div className="flex items-center gap-1.5 px-3">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-medium text-red-500">录制中</span>
            </div>
            <button
              className="btn-secondary !py-2 !px-3"
              onClick={() => setState('paused')}
            >
              <Pause size={16} />
            </button>
            <button
              className="btn-secondary !py-2 !px-3 text-red-500 hover:bg-red-50"
              onClick={() => setState('ended')}
            >
              <StopCircle size={16} />
            </button>
          </>
        )}

        {state === 'paused' && (
          <>
            <div className="flex items-center gap-1.5 px-3">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-xs font-medium text-amber-600">已暂停</span>
            </div>
            <button
              className="btn-primary !py-2 !px-3"
              onClick={() => setState('recording')}
            >
              <Play size={16} />
            </button>
            <button
              className="btn-secondary !py-2 !px-3 text-red-500 hover:bg-red-50"
              onClick={() => setState('ended')}
            >
              <StopCircle size={16} />
            </button>
          </>
        )}

        {state === 'ended' && (
          <div className="flex items-center gap-3 px-3">
            <span className="text-xs text-text-secondary">本次记录已结束</span>
            <button
              className="text-xs text-mint-600 hover:text-mint-700 font-medium"
              onClick={() => setState('idle')}
            >
              重新开始
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
