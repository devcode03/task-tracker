"use client";

import { useState } from "react";
import { Chk, Plus, Xx } from "../ui/Icons";

type AddTasksProps = {
    onAdd: (text: string) => void;
}


export default function AddTask({onAdd} : AddTasksProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [text, setText] = useState("");
    return (
        <div className="px-4 mt-3">
            {!isAdding ? (
                <button
                    onClick={() => setIsAdding(true)}
                    className="w-full flex items-center justify-center gap-2 border border-dashed border-(--br2) rounded-2xl p-4 text-sm text-(--tx2) bg-transparent transition-colors hover:border-(--ac) hover:text-(--ac)"
                >
                    <Plus />
                    Add Task
                </button>
            ) : (
                <div className="bg-(--s1) flex gap-3 items-center p-3 rounded-2xl px-4 py-3 border border-(--ac)">
                    <input
                        value={text}
                        onChange={(e) => {
                            setText(e.target.value);
                        }}
                        placeholder="What do you want to accomplish?"
                        className="flex-1 bg-transparent outline-none text-sm text-(--tx) placeholder:text-(--tx3)"
                    />
                    <button
                        onClick={() => {
                            onAdd(text)
                            setIsAdding(false);
                            setText("");
                        }}
                        className="w-8 h-8 rounded-lg shrink-0 bg-(--ac) text-black flex items-center justify-center ">
                        <Chk />
                    </button>
                    <button
                        onClick={() => {
                            setIsAdding(false);
                            setText("");
                        }}
                        className="w-8 h-8 rounded-lg shrink-0 bg-(--s3) text-(--tx3) flex items-center justify-center "
                    >
                        <Xx />
                    </button>
                </div>
            )}
        </div>
    );
}
