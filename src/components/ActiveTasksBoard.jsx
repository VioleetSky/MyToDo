import "../css/activeTasksBoard.css";
import pencil from "../assets/pencil.png";
import TaskItem from "./TaskItem.jsx";
import { useSelector} from "react-redux";

export default function ActiveTasksBoard(){
    const tasks = useSelector((state) => state.todos.todos);
    const activeTasks=tasks.filter((task)=>!task.completed);
    const handleDragStart = (e, id) => {
        e.dataTransfer.setData("taskId", id);
    }
    return (
        <div className="activeTasksBoard">
        <div className="activeTasksBoard__header">
            <img className="activeTasksBoard__header__logo" src={pencil} />
            <h2 className="activeTasksBoard__header-h2">Активні задачі</h2>
        </div>
            <div className="activeTasksBoard__body">
                <div className="activeTasksBoard__body-wrapper">
                    {activeTasks.length ===0 ? <div className="emptyTasksBoard">Активні задачі відсутні.</div>
                    :
                         activeTasks.map((task) => <TaskItem
                                key={task.id}
                                draggable
                                onDragStart={(e)=>handleDragStart(e, task.id)}
                                task={task}/>
                         )
                    }

                </div>
                { activeTasks.length!==0 && <div className="activeTasksBoard__footer">
                     <h5>Щоб перемістити завдання з активних у виконані, перетягніть потрібну задачу на дошку "Завершені завдання"</h5>
                </div>}
            </div>

        </div>
    )
}