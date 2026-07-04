'use client';

import { useState, type ReactNode } from 'react'
import type { Task, TaskStatus } from '@/lib/types'
import { Chk, Xx, Edit, Trash } from '@/components/ui/Icons'

type TaskItemProps = {
    task: Task;
    onMark: (id: string, status: TaskStatus) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, text: string) => void;
}


const STATUS_CONFIG = {
    completed: { dot: 'bg-[var(--cod)] border-[var(--co)] border  text-[var(--co)]', text: 'text-[var(--co)] line-through', icon: <Chk />, borderLeftColor: 'border-[var(--co)] bg-[var(--cod)]' },
    failed: { dot: 'bg-[var(--fad)] border-[var(--fa)] border  text-[var(--fa)]', text: 'text-[var(--fa)] line-through', icon: <Xx />, borderLeftColor: 'border-[var(--fa)] bg-[var(--fad)]' },
    pending: { dot: 'bg-[var(--s3)] border-[var(--tx3)] border ', text: 'text-[var(--tx)]', icon: null, borderLeftColor: 'border-[var(--tx3)] bg-[var(--s1)]' },
} satisfies Record<Task['status'], { dot: string; text: string; icon: ReactNode; borderLeftColor: string }>

export default function TaskItem({ task, onMark, onDelete, onEdit }: TaskItemProps) {
    const cfg = STATUS_CONFIG[task.status];
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);
    const containerTone = isEditing ? 'border-(--tx3) bg-(--s2)' : cfg.borderLeftColor;

    function onEditKeysDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Enter') {
            e.preventDefault();
            onEdit(task.id, editText);
            setIsEditing(false);
            return;
        }
        if (e.key === 'Esc') {
            e.preventDefault();

            setEditText(task.text);
            setIsEditing(false);
            return;
        }
    }
    function handleConfirmEdit() {
        onEdit(task.id, editText);
        setIsEditing(false);
    }
    function handleCancelEdit() {
        setEditText(task.text);
        setIsEditing(false);
    }

    return (
        <div className={`w-full flex gap-3 rounded-lg items-center border-l-[3px] p-3 ${containerTone}`}>
            <div className={`w-7 h-7 rounded-full shrink-0  flex justify-center items-center ${cfg.dot}`}>{cfg.icon}</div>
            {!isEditing ? (<>
            <span className={`min-w-0 flex-1 text-sm ${cfg.text}`}>{task.text}</span>
                <div className="flex gap-1 shrink-0">
                    {task.status !== 'completed'
                        && <button
                            onClick={() => onMark(task.id, 'completed')}
                            className='w-8 h-8 rounded-lg shrink-0 bg-(--cod) text-(--co)  flex items-center justify-center '>
                            <Chk />
                        </button>}
                    {task.status !== 'failed'
                        && <button
                            className="w-8 h-8 rounded-lg shrink-0 text-(--fa) border-(--fa) bg-(--fad) flex items-center justify-center"
                            onClick={() => onMark(task.id, 'failed')}>
                            <Xx />
                        </button>}
                    <button
                        onClick={() => setIsEditing(true)}
                        className="w-8 h-8 rounded-lg shrink-0 text-(--tx2) border-(--tx3) bg-(--s2) flex items-center justify-center">
                        <Edit />
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="w-8 h-8 rounded-lg shrink-0 text-(--tx2) border-(--tx3) bg-(--s2) flex items-center justify-center">
                        <Trash />
                    </button>
                </div>
            </>)
                : (
                    <>
                        <input
                            className='min-w-0 flex-1 text-sm bg-transparent border-(--ac) outline-none text-(--tx) border rounded-lg p-2'
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onKeyDown={e => onEditKeysDown(e)}
                            autoFocus />
                        <button
                            className="w-8 h-8 rounded-lg shrink-0 bg-(--cod) text-(--co)  flex items-center justify-center "
                            onClick={() => handleConfirmEdit()}>
                            <Chk />
                        </button>
                        <button
                            className="w-8 h-8 rounded-lg shrink-0 text-(--fa) border-(--fa) bg-(--fad) flex items-center justify-center "
                            onClick={() => handleCancelEdit()}>
                            <Xx />
                        </button>
                    </>

                )}
        </div>
    )
}