import React, { useEffect, useState } from 'react'

const List = () => {
    const [todaySchedule, setTodaySchedule] = useState([])
    const [Thing, setThing] = useState([])
    const [items, setItems] = useState({
        id: "",
        item: ""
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
        setThing([
            ...Thing,
            newItem
        ])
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
        setTodaySchedule([
            ...todaySchedule,
            newItem
        ])
        setItems({
            item: "",
            id: ""
        })
    }



  return (
    <div className='container px-5 my-5 mx-auto'>
        <div className='my-5'>
            <h1 className='font-bold text-3xl px-3'>Simple List</h1>
        </div>

        <div className='border border-gray-500 px-3 my-3 rounded-xl'>
            <input value={items.item} onChange={handleItems} className='border border-black p-2 my-3 rounded-xl w-1/2' placeholder='enter your list' type="text" />
            <div>
                <button onClick={hanldeTodaySchedule} className='bg-blue-600 px-4 py-2 text-white rounded-xl hover:bg-blue-700 transition-colors mb-2 mr-2'>Today's schedule</button>
                <button onClick={hanldeThing} className='bg-green-600 px-4 py-2 text-white rounded-xl hover:bg-green-700 transition-colors'>Things to Remmber</button>
            </div>
        </div>
        {/* {isLoading && <p>loading...</p>} */}
        <section className='border-2 border-gray-500 rounded-xl'>
            <div className=' flex justify-between w-full'>
                <div className='border-2 border-gray-500 w-full m-1 rounded-lg p-2 font-serif text-center text-slate-950 text-lg font-semibold'>
                    <h3>Today's Schedule</h3>
                </div>
                <div className='border-2 border-gray-500 w-full m-1 rounded-lg p-2 font-serif text-center text-slate-950 text-lg font-semibold'>
                    <h3>Things to Remember</h3>
                </div>
            </div>
            <div className='flex m-1 '>
                <ul className='w-full'>

                    {
                        todaySchedule.map((each) => {
                            return <li key={each.id}  className='border border-gray-500 p-2  hover:font-extrabold hover:bg-gray-200 transition-colors font-semibold text-lg'>{each.item}</li>
                                
                        })
                    }
                </ul>
                <ul className='w-full'>

                    {
                        Thing.map((each) => {
                            return <li key={each.id}  className='border border-gray-500 p-2  hover:font-extrabold hover:bg-gray-200 transition-colors font-semibold text-lg'>{each.item}</li>
                                
                        })
                    }
                </ul>
                
                
            </div>
        </section>
        
    </div>
  )
}

export default List