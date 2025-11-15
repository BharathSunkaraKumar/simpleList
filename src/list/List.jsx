import React, { useEffect, useState } from 'react'
import { IoToday } from "react-icons/io5";
import { RiTimerFill } from "react-icons/ri";
import { FaClipboardList } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import { TiTick } from "react-icons/ti";


const List = () => {
    const [todaySchedule, setTodaySchedule] = useState([])
    const [Thing, setThing] = useState([])
    const [items, setItems] = useState({
        id: "",
        item: "",
        completed: false
    })

    const [isLoading, setIsloading] = useState(false)

    useEffect(() => {
        const savededSchedule = JSON.parse(localStorage.getItem("todaySchedule")) || []
        const savedThing = JSON.parse(localStorage.getItem("thing")) || []
        setThing(savedThing)
        setTodaySchedule(savededSchedule)
        setIsloading(true)
    }, [])

    useEffect(() => {
        if(isLoading) {
            localStorage.setItem("todaySchedule", JSON.stringify(todaySchedule))
        }        
    }, [todaySchedule, isLoading])
    useEffect(() => {
        if(isLoading) {
            localStorage.setItem("thing", JSON.stringify(Thing))
        }
    }, [Thing, isLoading])

    const handleItems = (e) => {
        setItems({
            ...items,
            item: e.target.value
        })
    }

    const hanldeThing = () => {
        let newItem = {
            item: items.item,
            id: new Date().getTime().toString()
        }
        if(newItem.item.length > 0) {
            setThing([
                ...Thing,
                newItem
            ])
        }else{
            alert("please enter item")
        }
        setItems({
            item: "",
            id: ""
        })
    }

    const hanldeTodaySchedule = () => {
        let newItem = {
            item: items.item,
            id: new Date().getTime().toString()
        }
        if(newItem.item.length > 0) {

            setTodaySchedule([
                ...todaySchedule,
                newItem
            ])
        }else{
            alert("please enter item")
        }
        setItems({
            item: "",
            id: ""
        })
    }

    const handleDeleteSchedule = (id) => {
        let newItems = todaySchedule.filter((each) => each.id != id)
        setTodaySchedule(newItems)
    }

    const handleDeleteThing = (id) => {
        let newItems = Thing.filter((each) => each.id != id)
        setThing(newItems)
    }

    const handlecompleteSchedule = (id) => {
        setTodaySchedule(prev => prev.map(item => item.id == id ? {...item, completed: !item.completed} : item))
        
    }
    const handlecompleteThing = (id) => {
        setThing(prev => prev.map(item => item.id == id ? {...item, completed: !item.completed} : item))
       
    }

  return (
    <div className='container px-5 my-5 mx-auto'>
        <div className='my-5 flex items-center'>
            <h1 className='font-bold text-3xl px-3'>Simple List</h1>
            <FaClipboardList color='dodgerblue' size={30}/>
        </div>

        <div className='border border-gray-500 px-3 my-3 rounded-xl'>
            <input value={items.item} onChange={handleItems} className='border border-black p-2 my-3 rounded-xl md:w-1/2 w-full ' placeholder='enter your list' type="text" />
            <div className='flex justify-end md:justify-start'>
                <button onClick={hanldeTodaySchedule} className='bg-blue-600 px-4 py-2 text-white rounded-xl hover:bg-blue-700 transition-colors mb-2 mr-2 flex items-center gap-3'>
                    <span>Today's schedule</span>
                    <IoToday />
                </button>
                <button onClick={hanldeThing} className='bg-green-600 px-4 py-2 text-white rounded-xl hover:bg-green-700 transition-colors flex items-center gap-3 mb-3'>
                    <span>Things to Remember</span>
                    <RiTimerFill />
                    </button>
            </div>
        </div>
        {/* {isLoading && <p>loading...</p>} */}
        {
            todaySchedule.length>0 || Thing.length > 0 ? (
                <section className='border-2 border-gray-500 rounded-xl'>
            <div className=' flex justify-between w-full'>
                <div className='border-2 border-gray-500 w-full m-1 rounded-lg p-2 font-serif text-center text-slate-950 text-lg font-semibold'>
                    <h3>Today's Schedule</h3>
                </div>
                <div className='border-2 border-gray-500 w-full m-1 rounded-lg p-2 font-serif text-center text-slate-950 text-lg font-semibold'>
                    <h3>Things to Remember</h3>
                </div>
            </div>
            <div className='flex mt-2 mb-3'>
                <ul className='w-full'>

                    {
                        todaySchedule.map((each) => {
                            return <li key={each.id}  className='mx-2 border border-gray-500 p-2 hover:bg-gray-200 transition-colors font-semibold text-lg'>
                                <div className='flex justify-between items-center'>
                                    <i className={each.completed ? "line-through text-gray-500" : "font-semibold text-xl hover:font-extrabold"}>{each.item}</i>
                                    
                                    <div className='flex items-center gap-2'>
                                        <button onClick={()=>handleDeleteSchedule(each.id)} className='px-2 py-2 text-red-500 '><CiCircleRemove size={26}/>
                                    </button>
                                    <button>
                                        <TiTick onClick={()=>{handlecompleteSchedule(each.id)}} className='hover:cursor-pointer hover:text-blue-500' size={32}/>
                                    </button>
                                    </div>
                                </div>
                            </li>
                                
                        })
                    }
                </ul>
                <ul className='w-full'>

                    {
                        Thing.map((each) => {
                            return <li key={each.id}  className='border border-gray-500 p-2 mx-2 hover:font-extrabold hover:bg-gray-200 transition-colors font-semibold text-lg'>
                                <div className='flex justify-between items-center'>
                                    <i className={each.completed ? "line-through text-gray-500" : "font-semibold text-xl hover:font-extrabold"}>{each.item}</i>
                                    <div className='flex items-center gap-2'>
                                        <button onClick={()=>handleDeleteThing(each.id)} className='px-2 py-2 text-white text-red-500'><CiCircleRemove size={26}/>
</button>                           <button>
                                        <TiTick onClick={()=>{handlecompleteThing(each.id)}} className='hover:cursor-pointer hover:text-blue-500' size={32}/>
                                    </button>
                                    </div>
                                </div>
                            </li>
                                
                        })
                    }
                </ul>
                
                
            </div>
        </section>
            ) : <p className='font-mono text-center text-2xl mt-5'>Please enter items!</p>
        }
        
    </div>
  )
}

export default List