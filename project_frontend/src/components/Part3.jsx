import React from 'react'
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import ss1 from "../assets/ss1.png";


export const Part3 = () => {
    return (
        <>
            <div className='w-100 bg-[#386642] p-20 flex items-center justify-center gap-[400px] text-white h-[700px] rounded-2xl'>
                <div className='text-6xl'>
                    <p>Health Benefits of <br />Using Olive</p>
                </div>
                <div className='text-6xl'>
                    <p>Health Benefits of <br />Using Olive</p>
                </div>
            </div>


            <div className='flex flex-col gap-[100px] mt-[-100px] mb-[400px]'>
                <div className='w-3/5 bg-white text-black mx-auto p-[70px] rounded-2xl shadow-lg flex flex-row gap-[100px] justify-between'>

                    <div className="flex flex-col justify-between gap-20 ">
                        <h2 className="text-4xl font-semibold font-[400]">Achieve Nutritional Clarity</h2>

                        <ul className="text-gray-600 max-w-md flex flex-col gap-5 text-2xl font-[400]">

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Olive breaks down every ingredient into clear, actionable information.
                            </li>

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Olive scores products out of 100 based on additives, seed oils, processing level, and detected toxins.
                            </li>

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes.
                            </li>

                        </ul>
                    </div>

                    <img src={ss1} alt="ss1" className='w-[500px] h-[500px]' />


                </div>

                <div className='w-3/5 bg-white text-black mx-auto p-[70px] rounded-2xl shadow-lg flex flex-row gap-[100px] justify-between'>

                    <div className="flex flex-col justify-between gap-20 ">
                        <h2 className="text-4xl font-semibold font-[400]">Achieve Nutritional Clarity</h2>

                        <ul className="text-gray-600 max-w-md flex flex-col gap-5 text-2xl font-[400]">

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Olive breaks down every ingredient into clear, actionable information.
                            </li>

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Olive scores products out of 100 based on additives, seed oils, processing level, and detected toxins.
                            </li>

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes.
                            </li>

                        </ul>
                    </div>

                    <img src={ss1} alt="ss1" className='w-[500px] h-[500px]' />


                </div>
                 <div className='w-3/5 bg-white text-black mx-auto p-[70px] rounded-2xl shadow-lg flex flex-row gap-[100px] justify-between'>

                    <div className="flex flex-col justify-between gap-20 ">
                        <h2 className="text-4xl font-semibold font-[400]">Achieve Nutritional Clarity</h2>

                        <ul className="text-gray-600 max-w-md flex flex-col gap-5 text-2xl font-[400]">

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Olive breaks down every ingredient into clear, actionable information.
                            </li>

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Olive scores products out of 100 based on additives, seed oils, processing level, and detected toxins.
                            </li>

                            <li className="flex gap-4 items-start">
                                <IoCheckmarkCircleOutline className="bg-white shrink-0" size={40} />
                                Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes.
                            </li>

                        </ul>
                    </div>

                    <img src={ss1} alt="ss1" className='w-[500px] h-[500px]' />


                </div>

            </div>

        </>
    )
}
