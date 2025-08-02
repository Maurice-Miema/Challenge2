import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { RiDeleteBinLine } from "react-icons/ri";
import { RiMenu3Line } from "react-icons/ri";
import { CgClose } from "react-icons/cg";

function Nav() {
    const [ OpenMenu, setOpenMenu ] = useState(false);
    const Links = [
        {"link": "Comminity"},
        {"link": "Compary"},
        {"link": "Contact"}
    ]
    return (
        <section  className='flex justify-between items-center'>
            <nav className="hidden lg:block">
                <ul className='flex items-center gap-5'>
                    {Links.map((item, index) => (
                        <li 
                            className='text-md font-light'
                            key={index}
                        > {item.link} </li>
                    ))}
                </ul>
            </nav>

            <div>
                <h1 className='font-bold text-2xl'> BEAUTY</h1>
            </div>

            <div className="flex items-center gap-2 max-sm:hidden">
                <div className="relative">
                    <input 
                        type="search" 
                        name="" 
                        id="" 
                        placeholder='Search'
                        className='pl-8 pr-4 py-2 bg-gray-200 rounded-3xl text-sm focus:outline-0'
                    />
                    < IoSearchOutline  className="absolute top-3 left-3"/>
                </div>

                <div className="relative">
                    <button 
                        type="button"
                        className="bg-black text-white size-9 rounded-full justify-center flex items-center cursor-pointer"
                    >
                        <RiDeleteBinLine />
                    </button>
                    <strong
                    className="absolute top-0 right-0 size-3 rounded-full bg-green-400"></strong>
                </div>
            </div>

            {/* btn menu  */}
            <div className="lg:hidden block">
                <button 
                    type="button"
                    onClick={()=> setOpenMenu(true)}
                >
                    <RiMenu3Line size={30} />
                </button>
            </div>

            {/* nav menu responsive */}
            {OpenMenu && (
                <nav className="lg:hidden transition-all duration-300 origin-top block fixed inset-0 bg-black/85 backdrop-blur-md z-10">

                    <div className="pt-10 md:pl-20 pl-7">
                        <button 
                            type="button"
                            className="text-white"
                            onClick={()=> setOpenMenu(false)}
                        >
                            <CgClose size={30} />
                        </button>
                    </div>
                    <div className="flex justify-center md:pt-32 pt-24">
                        <ul className=''>
                            {Links.map((item, index) => (
                                <li 
                                    className='text-4xl text-white py-4 font-medium'
                                    key={index}
                                > {item.link} </li>
                            ))}
                        </ul>
                    </div>
                </nav>
            )}
            
        </section>
    )
}

export default Nav
