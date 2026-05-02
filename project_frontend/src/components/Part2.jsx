import React from 'react'

export const Part2 = () => {
    return (
        <>
            <div className="bg-white py-16 px-6">
                <div className="max-w-6xl mx-auto text-center">

                    {/* Heading */}
                    <h1 className="text-4xl md:text-5xl font-semibold text-[#2d3b1f] leading-tight">
                        How the Olive Food <br className="hidden md:block" />
                        Scanner App Works 🥑
                    </h1>

                    {/* Cards */}
                    <div className="grid md:grid-cols-3 gap-8 mt-16">

                        {/* Card 1 */}
                        <div className="bg-[#eef1ed] rounded-2xl p-6 text-left shadow-sm">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                Scan & Detect
                            </h3>

                            <div className="flex justify-center my-6">
                                <img
                                    src="https://via.placeholder.com/120"
                                    alt="scan"
                                    className="w-28 h-28 object-contain"
                                />
                            </div>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                When you open Olive simply scan the barcode to instantly detect
                                product ingredients. Olive’s intuitive design means busy parents
                                can quickly see which items contain harmful substances, delivering
                                peace of mind with every scan.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-[#eef1ed] rounded-2xl p-6 text-left shadow-sm">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                Data Analysis & Validation
                            </h3>

                            <div className="flex justify-center my-6 gap-2">
                                <img src="https://via.placeholder.com/50" className="rounded-lg" />
                                <img src="https://via.placeholder.com/50" className="rounded-lg" />
                                <img src="https://via.placeholder.com/50" className="rounded-lg" />
                            </div>

                            <div className="flex justify-center mb-4">
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                                    ✓ Safe to consume
                                </span>
                            </div>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                After scanning, our food scanner app compares product data with an
                                extensive, up-to-date food database. Using expert nutritional
                                guidelines, Olive filters out potentially dangerous ingredients so
                                you never have to second guess.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-[#eef1ed] rounded-2xl p-6 text-left shadow-sm">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                Actionable Insights & Recommendations
                            </h3>

                            <div className="flex justify-center my-6">
                                <img
                                    src="https://via.placeholder.com/120"
                                    alt="recommendation"
                                    className="w-32 h-32 object-cover rounded-xl"
                                />
                            </div>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                Once analyzed, Olive provides tailored insights and healthier
                                product suggestions. Olive proactively flags harmful ingredients
                                and offers personalized recommendations, empowering you to make
                                better choices for your family's health & nutrition.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}
