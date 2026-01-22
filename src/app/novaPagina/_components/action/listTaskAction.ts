import prisma from '../../../../lib/prisma';

export function ListTaskAction() {
    try {
        const tasks = prisma.tarefa.findMany(
            {
                orderBy: {
                    created_at: 'desc',
                },
            }
        );
        return tasks;
    } catch (error) {
        console.error("Erro ao listar tarefas", error);
        return [];
    }
}