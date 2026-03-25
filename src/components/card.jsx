import {LuLeafyGreen} from "react-icons/lu";

function card({
    name,
    // id,
    price,
    image,
    type
}) {
    return (
        <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg'>
            <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
                <img src ={image} alt='' className='object-cover'/>
            </div>
            <div className='w-full flex justify-between items-center'>
                {name}</div>

            <div className='w-full flex justify-between items-center '>
                <div>Rs {price}/</div>
                <div className='flex gap-2 text-green-500 font-semibold'><LuLeafyGreen/><span>{type}</span>
                </div>
            </div>
            <button className='w-full bg-green-500 text-white p-3 rounded-lg bg-green-400 text-gray-700 transition-all duration-300 hover:bg-green-500 hover:text-white'>Add to dish</button>
        </div>
    )


}

export default card
