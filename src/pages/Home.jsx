import React from "react";
import Nav from '../components/Nav'
import {food_items} from "../food.js";
import Card from "../components/card";
import categories from "../category";
// import categories from "../category";
function Home() {
    return (
        <div className='bg-slate-200 w-full min-h-screen'>
            <Nav/>
            <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
                {
                categories.map((item) => {
                    return <div className='w-[140px] h-[140px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-300 hover:text-white '>
                        {
                        item.icon
                    }
                        {
                        item.name
                    } </div>

            })
            } </div>
            <div className="w-full flex flex-wrap gap-5 px-5 justify-center item-center pt-8">
                {
                food_items.map((item) => (
                    <Card name={
                            item.food_name
                        }
                        id={
                            item.id
                        }
                        price={
                            item.price
                        }
                        image={
                            item.food_image
                        }
                        type={
                            item.food_type
                        }/>

                ))
            } </div>
        </div>
    );
}

export default Home
