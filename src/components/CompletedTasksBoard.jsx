import completed from "../assets/completed.png"
import "../css/completedTaskBoard.css";
import TaskItem from "./TaskItem.jsx";
import {useSelector, useDispatch} from "react-redux";
import {toggleTodo} from "../store/slice/todosSlice.js";

export default function CompletedTasksBoard(){
   const tasks = useSelector((state) => state.todos.todos);
   const dispatch = useDispatch();

    const filteredCompletedTasks = tasks.filter(task => task.completed);

    const handleDrop=(e)=>{
        const id=Number(e.dataTransfer.getData("taskId"));
        dispatch(toggleTodo(id));
    }
    return (
        <div className="completedTasksBoard">
            <div className="completedTasksBoard__header">
                <img className="completedTasksBoard__header-img" src={completed} alt="img" />
                <h2 className="completedTasksBoard__h2">Завершені задачі</h2>
            </div>
            <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="completedTasksBoard__body">
                <div className="completedTasksBoard__body-wrapper">
                {filteredCompletedTasks.length === 0
                    ?
                    <div className="emptyTasksBoard">
                    Виконані задачі відсутні.
                </div>
                    :
                    filteredCompletedTasks.map((task) => <TaskItem task={task} key={task.id} />) }
                </div>
            </div>
        </div>
    )
}