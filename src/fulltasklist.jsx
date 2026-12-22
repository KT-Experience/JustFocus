export default function TaskList({taskElment,onTaskDelete}){
    return(
        <>
            <ul>
                {taskElment.map((task) => (
                    <li key={task.id}>
                    {task.name} · {task.startTime}–{task.endTime} ·{' '}
                    {Math.floor(task.calculatedTime / 60)} mins
                    <button onClick={() => onTaskDelete(task.id)}>delete</button>
                    </li>
                    
                ))}
            </ul>
        </>
    )
}