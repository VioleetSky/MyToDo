import "../css/modal.css";
import ReactDOM from "react-dom";
import {useSelector, useDispatch} from "react-redux";
import {useState} from "react";
import {addTodo, addCategories, changeCountCategories} from "../store/slice/todosSlice.js";
const icons = import.meta.glob(
    "../assets/icons/*.{png,jpg,jpeg,svg}",
    {
        eager: true,
        import: "default"
    }
);
const iconsList=Object.values(icons);

export default function Modal({isOpen, onClose}) {

    const categories = useSelector(state => state.todos.categories);
    const dispatch = useDispatch();
    const [color, setColor] = useState("rgba(168, 9, 32, 0.74)");
    const [categoryTitle, setCategoryTitle] = useState("");
    const [taskTitle, setTaskTitle] = useState("");
    const [selectCategory, setSelectCategory] = useState("");
    const [icon, setIcon] = useState(iconsList[23]);
    const [isOpenIcons, setIsOpenIcons] = useState(false);

    if (!isOpen) return null;

    console.log(iconsList);

    const handleColorChange = color => setColor(color);
    const handlerAddCategory = (e) => {
    e.preventDefault();
    if(categoryTitle.trim() === "") return;
    const newCategory={
        id: Date.now(),
        title: categoryTitle,
        color: color,
        icon: icon,
        count: 0
    }
    setCategoryTitle("");
    setColor("rgba(168, 9, 32, 0.74)");
    setIsOpenIcons(false);
    dispatch(addCategories(newCategory));
    }
    const handleChangeCategory=(value) => setCategoryTitle(value);
    const handlerAddTask=(e) => {
        e.preventDefault();
        if(taskTitle.trim() === "") return;
        const newTask={
            id:Date.now(),
            title:taskTitle,
            category: selectCategory,
            completed: false,
        }
        setTaskTitle("");
        setSelectCategory("");
        dispatch(changeCountCategories(selectCategory))
        dispatch(addTodo(newTask));
    }
    const handleChangeTask=(value) => setTaskTitle(value);
    const handleSelectCategory=(e) => {
        e.preventDefault();
        setSelectCategory(e.target.value);
    }
    const handleOpenIconsList=()=>setIsOpenIcons(!isOpenIcons);

    const handleSelectIcon=(icon)=>setIcon(icon);

return ReactDOM.createPortal(
    <div className="overlay" onClick={onClose}>
    <div className="modal" onClick={(e)=>e.stopPropagation()}>
      <img onClick={onClose} className="modal__btnClose" src={new URL(`../assets/cross.png`, import.meta.url)}/>
        <h2>Додати нову задачу</h2>
        <div className="modal__wrapper">

            <form
                onSubmit={(e)=>handlerAddTask(e)}
                className="modal__formAddTask">
                <div className="modal__formAddTask-wrapper">
                <input
                className="modal__inputAddTask"
                type="text"
                value={taskTitle}
                onChange={(e)=>handleChangeTask(e.target.value)}
                required
                minLength={3}
                maxLength={30}
                placeholder={`Назва задачі`}
                />
                <button
                    disabled={!selectCategory}
                    type="submit"
                    className={selectCategory && taskTitle.length>2?  "modal__btnAddTask"
                        : "modal__btnAddTask-disabled"
                }>Додати</button>
                </div>

                <h4>Оберіть категорію :</h4>
                <div className="modal__listCategories">
                    {categories.length>0 && categories.map(category =>
                        <button
                        key={category.title}
                        value={category.title}
                        type="button"
                        className={
                            selectCategory ===category.title ?  "modal__selectCategory-active"
                                : "modal__selectCategory"}
                        onClick={(e) => handleSelectCategory(e)}
                        style={{"--category-color":category.color}}
                    >
                        {category.title}</button>)}
                </div>
            </form>


            <div
                className="modal__addNewCategory">
                <h2>Додати нову категорію :</h2>
                <form
                    onSubmit={(e)=>handlerAddCategory(e)}
                className="modal__formAddNewCategory"
                >
                    <input
                        className="modal__inputAddNewCategory"
                           type="text"
                        value={categoryTitle}
                        onChange={(e)=>handleChangeCategory(e.target.value)}
                        minLength={3}
                        maxLength={20}
                           placeholder="Додати нову категорію" />
                    <input
                        type="color"
                        className="modal__inputColor"
                        value={color}
                        placeholder="Color"
                        onChange={(e)=>handleColorChange(e.target.value)}
                    />

                    <div className="modal__iconList-wrapper">
                        <button
                            type="button"
                            onClick={handleOpenIconsList}
                            className="modal__iconButton"
                        >
                            <img
                                className="modal__iconImage"
                                alt="Оберіть іконку"
                                src={icon}
                            />
                        </button>

                        {isOpenIcons && (
                            <div className="modal__iconsList">

                                {iconsList.map((item) => (
                                    <button
                                        className="iconSelect__button"
                                        type="button"
                                        key={item}
                                        onClick={() => handleSelectIcon(item)}
                                    >
                                        <img
                                            className="iconSelect__button-image"
                                            alt="icon"
                                            src={item}
                                        />
                                    </button>
                                ))}

                            </div>
                        )}

                    </div>
                    <button
                        className={categoryTitle.length>2 ?
                            "modal__btnAddNewCategory"
                            : "modal__btnAddNewCategory-disabled"}
                        disabled={!categoryTitle}
                        type="submit"
                    >Додати</button>
                </form>
            </div>
        </div>
    </div>
    </div>, document.body
)
}