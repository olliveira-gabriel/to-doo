import { useContext } from "react";
import { TasksContext } from "../contexts/tasks-context";
import { TaskState } from "../models/task";

export default function useTasks() {

    const context = useContext(TasksContext);

    if (!context) {
        throw new Error("useTasks precisa ser usado dentro de um <TasksProvider>");
    }

    const { tasks, isLoadingTasks, prepareTask, updateTask, deleteTask } = context;

    const createdTasks = tasks.filter((task) => task.state === TaskState.Created);

    return {
        tasks,
        isLoadingTasks,
        taskCount: createdTasks.length,
        concludedTaskCount: createdTasks.filter((task) => task.concluded).length,
        prepareTask,
        updateTask,
        deleteTask,
    }

}
