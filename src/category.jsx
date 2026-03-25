import {TiThSmallOutline} from "react-icons/ti";
import {MdFreeBreakfast} from "react-icons/md";
import {TbSoupFilled} from "react-icons/tb";
import {GiNoodles} from "react-icons/gi";
import {BiFoodMenu} from "react-icons/bi";
import {FaPizzaSlice} from "react-icons/fa";
import {FaBurger} from "react-icons/fa6";


export const categories = [

    {
        id: 1,
        name: "All",
        icon: <TiThSmallOutline className='w-[60px] h-[60px] text-green-600' />
    },

    {
        id: 2,
        name: "Breakfast",
        price: '100',

        icon: <MdFreeBreakfast className='w-[60px] h-[60px] text-green-600' />


    },


    {
        id: 3,
        name: "Soup",
        icon: <TbSoupFilled className='w-[60px] h-[60px] text-green-600' />
    },
    {
        id: 4,
        name: "Noodles",
        icon: <GiNoodles className='w-[60px] h-[60px] text-green-600' />
    }, {
        id: 5,
        name: "MainCourse",
        icon: <BiFoodMenu className='w-[60px] h-[60px] text-green-600' />
    }, {
        id: 6,
        name: "Pizza",
        icon: <FaPizzaSlice className='w-[60px] h-[60px] text-green-600' />
    }, {
        id: 7,
        name: "Burger",
        icon: <FaBurger className='w-[60px] h-[60px] text-green-600' />
    }


]
export default categories
