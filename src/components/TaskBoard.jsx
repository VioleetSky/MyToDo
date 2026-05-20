import "../css/taskBoard.css";
import ActiveTasksBoard from './ActiveTasksBoard';
import CompletedTasksBoard from './CompletedTasksBoard';

export default function TaskBoard(){
    return (
        <div className="taskBoardWrapper">
                <div className="taskBoard">
                    <div className="taskBoard__activeTasks">
                        <ActiveTasksBoard />
                    </div>
                    <div className="taskBoard__completedTasks">
                        <CompletedTasksBoard />
                    </div>

                </div>

        </div>
    )
}