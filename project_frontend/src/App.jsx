import { useState } from "react";
import {
  FaChevronDown,
  FaChevronUp,
  FaBars,
  FaTimes,
  FaArrowRight
} from "react-icons/fa";
import { DiApple } from "react-icons/di";

import { Footer } from "./components/Footer";
import { Part2 } from "./components/Part2";
import { Part3 } from "./components/Part3";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solution, setSolution] = useState(false);
  const [blog, setBlog] = useState(false);
  const [food, setFood] = useState(false);

  return (
    <>
      <div className="w-[75%] min-h-screen bg-[#f5faf7] mx-auto rounded-2xl shadow-lg">
        {/* Navbar */}
        <nav className="w-[100%] mx-auto mt-20 bg-[#f5faf7] rounded-2xl px-6 lg:px-10 py-4  my-4 py-5">


          <div className="flex items-center justify-between">

            {/* Logo */}
            <h1 className="text-3xl md:text-5xl font-bold text-[#b7c229]">
              Olive
            </h1>

            {/* Desktop Menu */}
            <ul className="hidden lg:flex items-center gap-10 text-[20px] font-medium text-[#333]">

              <li
                className="flex items-center gap-1 cursor-pointer"
                onMouseEnter={() => setSolution(true)}
                onMouseLeave={() => setSolution(false)}
              >
                Solutions
                {solution ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
              </li>

              <li className="cursor-pointer">Features</li>
              <li className="cursor-pointer">Pricing</li>

              <li
                className="flex items-center gap-1 cursor-pointer"
                onMouseEnter={() => setBlog(true)}
                onMouseLeave={() => setBlog(false)}
              >
                Blog
                {blog ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
              </li>

              <li className="cursor-pointer">Restaurants</li>

              <li
                className="flex items-center gap-1 cursor-pointer"
                onMouseEnter={() => setFood(true)}
                onMouseLeave={() => setFood(false)}
              >
                Food
                {food ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
              </li>
            </ul>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-8">
              <button className="text-[20px] font-medium">Sign in</button>

              <button className="bg-[#234b12] text-white px-7 py-4 rounded-full flex items-center gap-3 text-[20px]">
                Get Olive <FaArrowRight size={14} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="lg:hidden mt-6 flex flex-col gap-5 text-lg font-medium text-[#333]">

              <p>Solutions</p>
              <p>Features</p>
              <p>Pricing</p>
              <p>Blog</p>
              <p>Restaurants</p>
              <p>Food</p>
              <p>Sign in</p>

              <button className="bg-[#234b12] text-white px-6 py-3 rounded-full w-fit flex items-center gap-2">
                Get Olive <FaArrowRight size={12} />
              </button>

            </div>
          )}

        </nav>

        {/* Page Content */}
        <div className="bg-[#f5faf7] justify-center items-center rounded-2xl p-20 lg:p-32 text-center mt-10">

          <h1 className="text-8xl subpixel-antialiased font-medium tracking-wide text-[#253612]">
            The Safest Way to <br />Shop for Groceries</h1>
          <div className="mt-24 flex-1">
          </div>

          <p className="text-2xl">Use the Olive Food Scanner App to Instantly Eliminate<br />
            Harmful Ingredients from Your Family's Diet and Get<br />
            Expert-Backed Food Insights</p>
          <div className="mt-24 flex-1">
          </div>


          <button className="flex items-center justify-center gap-3 text-2xl text-white bg-[#253612] px-6 py-3 m-5 mx-auto rounded-3xl w-75 text-center">
            <DiApple className="text-3xl" />
            <span>Download for iOS</span>
          </button>

        </div>

      </div>


      <div className="my-20 ">
        <Part2 />
      </div>

      <Part3 />
      <div className="mt-24">
        <Footer />
      </div>


    </>
  );
}