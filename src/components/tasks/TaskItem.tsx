import type { ReactNode } from 'react'
import type { Task } from '@/lib/types'
import { Chk, Xx, Edit, Trash } from '@/components/ui/Icons'

type TaskItemProps = {
    task: Task;
}


const STATUS_CONFIG = {
    completed: { dot: 'bg-[var(--co)]', text: 'text-[var(--co)] line-through', icon: <Chk />, borderLeftColor: 'border-[var(--co)] bg-[var(--cod)]' },
    failed: { dot: 'bg-[var(--fa)]', text: 'text-[var(--fa)] line-through', icon: <Xx />, borderLeftColor: 'border-[var(--fa)] bg-[var(--fad)]' },
    pending: { dot: 'bg-[var(--s1)]', text: 'text-[var(--tx)]', icon: null, borderLeftColor: 'border-[var(--tx3)] bg-[var(--s1)]' },
} satisfies Record<Task['status'], { dot: string; text: string; icon: ReactNode; borderLeftColor: string }>

export default function TaskItem({ task }: TaskItemProps) {
    const cfg = STATUS_CONFIG[task.status]

    return (
        <div className={`flex gap-3 rounded-lg items-center border-l-[3px] p-3 ${cfg.borderLeftColor}`}>
            <div className={`w-7 h-7 rounded-full shrink-0  flex justify-center items-center ${cfg.dot}`}>{cfg.icon}</div>
            <span className={`flex-1 text-sm ${cfg.text}`}>{task.text}</span>
            <div className="flex gap-1 shrink-0">
                {task.status !== 'completed' && <button><Chk /></button>}
                {task.status !== 'failed' && <button><Xx /></button>}
                <button><Edit /></button>
                <button><Trash /></button>
            </div>

        </div>
    )
}