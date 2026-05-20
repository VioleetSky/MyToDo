import "../css/mainComponent.css";
import MainColumn from "./MainColumn.jsx";
import TaskBoard from "./TaskBoard.jsx";

export default function MainComponent() {
    return (
        <div className="mainComponent">
            <MainColumn/>
            <TaskBoard />
        </div>
    )
}