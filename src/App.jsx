import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
    const [todo, settodo] = useState("")


    const [todos, settodos] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    const [showfinished, setshowfinished] = useState(true)

    const togglefinished = (e) => {
        setshowfinished(!showfinished)
    }


    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const handleadd = () => {
        settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
        settodo("")
    }

    const handlechange = (e) => {
        settodo(e.target.value)
    }

    const handleedit = (e, id) => {
        let t = todos.filter(i => i.id === id)
        settodo(t[0].todo)
        let newtodos = todos.filter(item => {
            return item.id !== id
        });
        settodos(newtodos)
    }

    const handledelete = (e, id) => {
        if (!window.confirm("Are you sure you want to delete this todo?")) {
            return;
        }

        let newtodos = todos.filter(item => item.id !== id);
        settodos(newtodos);
    }

    const handlecheckbox = (e) => {
        let id = e.target.name;
        let index = todos.findIndex(item => {
            return item.id === id;
        })
        let newtodos = [...todos]
        newtodos[index].isCompleted = !newtodos[index].isCompleted
        settodos(newtodos)
    }


    return (
        <>
            <Navbar />


            <div className="addtodo flex flex-col lg:flex-row items-center justify-between gap-4 w-[95%] sm:w-[90%] lg:w-[63vw] mx-auto mt-8 p-4">
                <h1 className='text-2xl font-bold'>Add your TODOs -</h1>
                <div className='flex w-full lg:w-[45vw] gap-3'>
                    <input value={todo} onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleadd();
                        }
                    }} onChange={handlechange} className='rounded-3xl border-2 pl-3 h-10 sm:h-11 lg:h-12 w-full sm:w-[70%] lg:w-[36vw] text-sm sm:text-base'
                        placeholder='Enter your todo here' type="text" />
                    <button disabled={todo.length <= 1} onClick={handleadd} className='disabled:bg-blue-900 rounded-3xl bg-blue-950 text-white
                    px-4 sm:px-5 lg:px-6 h-10 sm:h-11 lg:h-12 text-sm sm:text-base cursor-pointer'>Save</button>
                </div>
            </div>


            <div className='w-[95%] sm:w-[90%] lg:w-[81vw] mx-auto flex justify-end mt-8 mb-3 text-xs sm:text-sm lg:text-base font-bold'>
    <label className='flex items-center gap-2 cursor-pointer'>
        <input
            onChange={togglefinished}
            checked={showfinished}
            type="checkbox"
        />
        Show Finished TODOs
    </label>
</div>


            <div className="cont mb-20 pb-10 bg-blue-300 min-h-[58vh] sm:min-h-[60vh] md:min-h-[62vh] lg:min-h-[54vh] xl:min-h-[56vh] 2xl:min-h-[58vh] w-[95%] sm:w-[90%] lg:w-[81vw] mx-auto mt-8 rounded-3xl px-4 sm:px-6">
                <h1 className='pt-6 text-xl sm:text-2xl lg:text-3xl font-extrabold text-center mb-8 underline'>Your TODO List</h1>
                


                <div className="todos flex flex-col gap-4 items-center">
                    {todos.length === 0 && <div className='font-medium opacity-50 text-xl sm:text-2xl lg:text-4xl mt-16 text-center'>No TODOs to Display</div>}
                    {todos.map(item => {
                        return (showfinished || !item.isCompleted) && (
                            <div key={item.id} className="todo flex justify-between items-center w-full lg:w-4/5 min-h-12 gap-3">
                                <div className='info flex items-center gap-3 w-[75%]'>
                                    <div className="cb flex justify-center items-center">
                                        <input onChange={handlecheckbox} name={item.id} checked={item.isCompleted} type="checkbox" />
                                    </div>
                                    <div className={`text ${item.isCompleted ? "line-through" : ""} text-sm sm:text-lg lg:text-2xl font-bold flex items-center w-full break-words`}>{item.todo}</div>
                                </div>

                                <div className="button flex gap-2 sm:gap-3">
                                    <button onClick={(e) => { handleedit(e, item.id) }} className='bg-blue-950 text-white border px-2 sm:px-3 py-1 text-xs sm:text-sm rounded cursor-pointer'>Edit</button>
                                    <button onClick={(e) => { handledelete(e, item.id) }} className='bg-blue-950 text-white border px-2 sm:px-3 py-1 text-xs sm:text-sm rounded cursor-pointer'>Delete</button>
                                </div>
                            </div>)
                    })}

                </div>
            </div>
        </>
    )
}

export default App