import "../css/index.css";
import {useSelector} from "react-redux";

function TaskItem({ task, onDragStart  }) {
    const categories = useSelector((state) => state.todos.categories);

    const categoryItem =
        categories.find((c) => c.title === task.category) || {};
    const iconPath = categoryItem.icon
        ? new URL(`${categoryItem.icon}`, import.meta.url).href
        : "";


    return (
        <div
            draggable={!!onDragStart}
            onDragStart={onDragStart}
            className="activeTasksBoard__task">
            {iconPath && <img className="activeTasksBoard__task-img" src={iconPath} alt={task.category} />}

            <h4>{task.title}</h4>

            <p
                style={{
                    color: categoryItem.color || "gray",
                    backgroundColor: `color-mix(in srgb, ${categoryItem.color || "gray"}, transparent 90%)`,
                    borderRadius: 50,
                    padding: "5px",
                    textAlign: "center"
                }}
            >
                {task.category}
            </p>
        </div>
    );
}

export default TaskItem;