"use client"

import {Trash2} from 'lucide-react'
import deleteTaskAction from './action/deleteTaskAction';

export default function DeleteTask({ taskId }: { taskId: string }) {
    async function handleDelete(taskId: string) {
        deleteTaskAction(taskId);
        window.location.reload();
    }

    return (
        <div>  
            <Trash2 
            onClick={() => handleDelete(taskId)}/>
        </div>
    )
}