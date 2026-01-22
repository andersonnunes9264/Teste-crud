"use server"

import prisma from '@/lib/prisma';

export async function createTaskAction(text: string) {
    try {
        const task = await prisma.tarefa.create({
            data: {
                title: text,
                completed: false,
            },
        })

        return task;
    } catch (error) {
        return null
        console.error("Erro ao criar tarefa", error);
    };
}    