import Button from "../components/button";
import PlusIcon from "../assets/icons/Plus-Regular.svg?react"
import TaskItem from "./task-item";
import useTasks from "../hooks/use-tasks";
import { TaskState } from "../models/task";


export default function TaskList(){

    const { tasks, isLoadingTasks, prepareTask } = useTasks();

    function handleNewTask(){
         prepareTask()
    }

    return (
        <>
        <section>
            <Button icon={PlusIcon} onClick={handleNewTask}
            disabled={isLoadingTasks || tasks.some((task) => task.state === TaskState.Creating)}
            className="w-full">Nova Tarefa</Button>
        </section>
        <section className="space-y-2">
            {isLoadingTasks
                ? Array.from({ length: 3 }).map((_, index) => (
                    <TaskItem key={index} loading task={{ id: index.toString(), title: "" }}/>
                ))
                : tasks.map((task) => <TaskItem key={task.id} task={task}/>)}

        </section>
        </>
    )
}
