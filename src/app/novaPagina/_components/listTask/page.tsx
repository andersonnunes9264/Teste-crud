
import UpdateTask from '../updateTask/page'
import DeleteTask from '../deleteTask/page'

export default function ListTask({ tasks }: { tasks: any[] }) {
    return (
        <div className='w-md'>
            {tasks.map((task) => (
                <div
                    className="border-2 border-cyan-400 w-full flex items-center justify-between p-3 my-1 rounded-sm"
                    key={task.id}>
                    {task.title}
                    <div className='flex gap-2' >
                        <UpdateTask taskId={task.id} taskTitle={task.title} />
                        <DeleteTask taskId={task.id} />
                    </div>
                </div>
            ))}
        </div>
    )
}