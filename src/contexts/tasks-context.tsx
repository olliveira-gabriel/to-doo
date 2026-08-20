import { createContext, useEffect, useState, type ReactNode } from "react";
import useLocalStorage from "../hooks/use-local-storage";
import { TASK_KEY, TaskState, type Task } from "../models/task";
import { delay } from "../helps/utils";

interface TasksContextValue {
    tasks: Task[];
    isLoadingTasks: boolean;
    prepareTask: () => void;
    updateTask: (id: string, payload: Partial<Pick<Task, "title" | "concluded">>) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
}

export const TasksContext = createContext<TasksContextValue | null>(null);

interface TasksProviderProps {
    children: ReactNode;
}

export function TasksProvider({ children }: TasksProviderProps) {

    const [tasks, setTasks] = useLocalStorage<Task[]>(TASK_KEY, []);
    const [isLoadingTasks, setIsLoadingTasks] = useState(true);

    // Simula o GET /tasks: o localStorage faz o papel do servidor,
    // e o delay faz o papel da latencia da rede.
    useEffect(() => {
        async function loadTasks() {
            await delay(2000)
            setIsLoadingTasks(false)
        }

        loadTasks()
    }, [])

    function prepareTask() {
        setTasks((tasks) => [...tasks, {
            id: Math.random().toString().substring(2, 9),
            title: "",
            state: TaskState.Creating
        }])
    }

    // Simula o POST/PUT /tasks/:id
    async function updateTask(id: string, payload: Partial<Pick<Task, "title" | "concluded">>) {
        await delay(1000)

        setTasks((tasks) =>
            tasks.map((task) => task.id === id ? {
                ...task, state: TaskState.Created, ...payload}
                : task)
        )
    }

    // Simula o DELETE /tasks/:id
    async function deleteTask(id: string) {
        await delay(1000)

        setTasks((tasks) => tasks.filter((task) => task.id !== id))
    }

    return (
        <TasksContext.Provider value={{ tasks, isLoadingTasks, prepareTask, updateTask, deleteTask }}>
            {children}
        </TasksContext.Provider>
    )
}
