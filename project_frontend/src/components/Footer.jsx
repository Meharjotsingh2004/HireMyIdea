import React from 'react'

export const Footer = () => {
    return (
        <>
            <div className="relative bottom-10 left-1/2 -translate-x-1/2 w-[75%] bg-[#386642] text-white rounded-[50px]  px-16 py-14">

                {/* Top Section */}
                <div className="grid grid-cols-3 gap-12">

                   
                    <div className="space-y-5 text-[20px]">
                        <strong className='text-[25px]'>Explore More Olive Tools</strong>
                        <p>Explore Foods</p>
                        <p>Allergy Scanner App</p>
                        <p>Gluten Free Scanner</p>
                        <p>Dairy Free App</p>
                        <p>Food Ingredient Checker</p>
                    </div>

                    {/* Middle Links */}
                    <div className="space-y-5 text-[20px]">
                        <strong className='text-[25px]'>About</strong>
                        <p>Blog</p>
                        <p>Email us</p>
                        <p>Contact us</p>
                    </div>

                    {/* Right Subscribe */}
                    <div className="space-y-6">
                        <h1 className="text-[60px] font-bold text-[#c8d43f]">Olive</h1>

                        <p className="text-[22px] leading-relaxed text-gray-200">
                            Get the latest lab testing data <br />
                            sent directly to your inbox.
                        </p>

                        <div className="flex gap-4 mt-6">
                            <input
                                type="text"
                                placeholder="Enter Email address"
                                className="bg-[#557c58] px-6 py-4 rounded-full w-[280px] outline-none placeholder:text-gray-200"
                            />

                            <button className="bg-white text-[#386642] px-8 py-4 rounded-full font-semibold">
                                Subscribe
                            </button>
                        </div>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t border-[#6d8b6e] my-12"></div>

                {/* Bottom Section */}
                <div className="flex justify-between items-center text-[20px] text-gray-200">

                    <div className="flex gap-10">
                        <p>Terms of Service</p>
                        <p>Privacy Policy</p>
                        <p>Refund Policy</p>
                        <p>Medical Consent</p>
                        <p>Sign in</p>
                    </div>

                    <p>© 2026 Olive Inc.</p>

                </div>

            </div>
        </>
    )
}
