import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import InputCheckBox from "../components/input-checkbox";
import Text from "../components/text";
import Skeleton from "../components/skeleton";
import TrashIcon from"../assets/icons/Trash-Regular.svg?react"
import PencilIcon from"../assets/icons/PencilSimple-Regular.svg?react"
import XIcon from "../assets/icons/X-Regular.svg?react"
import CheckIcon from "../assets/icons/Check-Regular.svg?react"
import React from "react";
import InputText from "../components/input-text";
import { TaskState, type Task } from "../models/task";
import { cx } from "class-variance-authority";
import useTasks from "../hooks/use-tasks";


interface TaskItemProps {
    task: Task;
    loading?: boolean;
}

export default function TaskItem({ task, loading }: TaskItemProps){

    const [isEditing, setIsEditing] = React.useState(task.state === TaskState.Creating)
    const [taskTitle, setTaskTitle] = React.useState(task.title || "")
    const [isSaving, setIsSaving] = React.useState(false)
    const [isDeleting, setIsDeleting] = React.useState(false)
    const [isUpdatingStatus, setIsUpdatingStatus] = React.useState(false)
    const { updateTask, deleteTask } = useTasks()


    function handleChangeTasktitle(e: React.ChangeEvent<HTMLInputElement>){
        setTaskTitle(e.target.value || "" )
    }

    function handleEditTask(){
        setIsEditing(true)
    }

    async function handleExitEditTask(){
        if (task.state === TaskState.Creating){
            setIsDeleting(true)
            await deleteTask(task.id)
            return
        }
        setIsEditing(false)
    }

    async function handleSavedTask(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        setIsSaving(true)
        await updateTask(task.id,{title: taskTitle})
        setIsSaving(false)
        setIsEditing(false)
    }


    async function HandleUpfateTaskStatus(e: React.ChangeEvent<HTMLInputElement>){
        const checked = e.target.checked
        setIsUpdatingStatus(true)
        await updateTask(task.id, { concluded: checked })
        setIsUpdatingStatus(false)
    }

    async function handleClickDeleteTask(){
        setIsDeleting(true)
        await deleteTask(task.id)
    }

    return(
            <Card size="md">
                {!isEditing?
                <div  className="flex items-center gap-4">
                    <InputCheckBox
                    loading={loading || isUpdatingStatus}
                    value={task.concluded?.toString()}
                    checked={task.concluded}
                    onChange={HandleUpfateTaskStatus}
                    />
                    {loading ? (
                        <Skeleton className="flex-1 h-6"/>
                    ) : (
                        <Text className={cx("flex-1",{
                            "line-through text-grey-300": task?.concluded,
                        })} > {task?.title}</Text>
                    )}
                    <div className="flex gap-1">
                        <ButtonIcon type="button" icon={TrashIcon} variant="tertiary" loading={loading} handling={isDeleting} onClick={handleClickDeleteTask}/>
                        <ButtonIcon type="button"  icon={PencilIcon} variant="tertiary" loading={loading} onClick={handleEditTask}/>
                    </div>

                </div>
                :(
                <form onSubmit={handleSavedTask} className="flex items-center gap-4">
                    <InputText value={taskTitle} onChange={ handleChangeTasktitle} required autoFocus className="flex-1"/>
                        <div className="flex gap-1">
                            <ButtonIcon type="button" icon={XIcon} variant="secondary" handling={isDeleting} onClick={handleExitEditTask}/>
                            <ButtonIcon type="submit" icon={CheckIcon} variant="primary" handling={isSaving} />
                        </div>

                </form>
                )

                }

            </Card>

    )
}
