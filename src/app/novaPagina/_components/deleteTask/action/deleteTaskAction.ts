"use server"

import prisma from "@/lib/prisma"

export default async function deleteTaskAction(taskId: string) {
try {
    const deleteTask = await prisma.tarefa.delete({
        where: {
            id: taskId
        }
    });
    return deleteTask;

} catch (error) {
    console.error("Erro ao deletar tarefa:", error);
}
}