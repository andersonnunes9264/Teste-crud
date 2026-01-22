import CreateTask from "./_components/createTask/page"
import ListTask from "./_components/listTask/page"
import { ListTaskAction } from "./_components/action/listTaskAction"


export default async function NovaPagina() {
    const tasks = await ListTaskAction();
    return (
        <div className="w-full h-screen flex flex-col items-center justify-center">
            <h1>Nova Página</h1>
            <CreateTask />
            <ListTask tasks={tasks} />
        </div>
    )

}