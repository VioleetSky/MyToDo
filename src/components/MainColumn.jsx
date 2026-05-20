import '../css/mainColumn.css'
import numberList from "../assets/numberList.png";
import sparkls from "../assets/sparkls.png";
import bee from "../assets/bee.png";
import {useState} from "react";
import Modal from "./Modal.jsx";
import {useSelector} from "react-redux";

export default function MainColumn (){
    const categories = useSelector(state => state.todos.categories);
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="mainColumn">
            <div className="mainColumn__header-wrapper">
            <div className="mainColumn__header">
                <img className="mainColumn__img-list" src={numberList}/>
                <h1 className="mainColumn__header-h1">My ToDo</h1>
                <img className="mainColumn__img-sparkl" src={sparkls} />
            </div>
            <button
                onClick={() => setIsOpen(true)}
                className="mainColumn__button-addTask">
                <svg
                    className="mainColumn__button-svg"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                ><path
                        fillRule="evenodd"
                        d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
                    />
                </svg>
                Додати задачу
            </button>
            </div>
            <div className="mainColumn__categories">
                <h3 className="mainColumn__categories-h">Категорії</h3>
                <div className="mainColumn__button-categories">
                    {categories.map((item, index) =>
                            <div className="button-categories" key={index}>
                                <img className="button-categories__img" src={new URL(`${item.icon}`, import.meta.url)}/>
                                {item.title}
                                <p
                                    style={{"--item-color": item.color}}
                                    className="button-categories__counter">
                                    {item.count}
                                </p>
                            </div>)}
                </div>
                <img className="mainColumn__bee" src={bee}/>

            </div>
            <Modal isOpen={isOpen} onClose={()=>setIsOpen(false)} />
        </div>)
}