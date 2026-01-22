"use client"

import { useState } from 'react';
import { Edit, Edit2Icon } from 'lucide-react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button';
import { updateTaskAction } from './action/updateTaskAction';


export default function UpdateTask({ taskId, taskTitle }: { taskId: string, taskTitle: string }) {
    
    async function handleUpdateTask(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        await updateTaskAction(taskId, titleTask);
        window.location.reload();
    }

    const [titleTask, setTitleTask] = useState(taskTitle);
    return (
        <div>
            <Dialog>
                <DialogTrigger>
                    <Edit2Icon />
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            <form onSubmit={handleUpdateTask} className='flex gap-2' >
                                <Input type="text"
                                value={titleTask}
                                onChange={(e) => setTitleTask(e.target.value)}/>
                                <Button type='submit'>Atualizar</Button>
                            </form>
                        </DialogTitle>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    );
}