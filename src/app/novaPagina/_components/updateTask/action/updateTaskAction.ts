"use server"

import prisma from '@/lib/prisma';  

export async function updateTaskAction(taskId: string, titleTask: string) {
    try {

        const updateTask = await prisma.tarefa.update({
            where: {
                id: taskId,
            },
            data: {
                title: titleTask,
            },
        });
        return updateTask;
        
    } catch (error) {
        console.error("Erro ao atualizar tarefa", error);
        return null;
    }
}