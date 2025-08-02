import { BsArrowUpRight } from "react-icons/bs";
import { IoIosPlay } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";

function Herosection() {
    return (
        <section className='pt-2 grid grid-cols-1 lg:grid-cols-2 gap-2'>
            {/* coll 1 */}
            <div className=''>
                <div>
                    <div className='py-14'>
                        <h1 className='md:text-7xl text-5xl font-md font-roboto'>
                            Discover your <br /> 99% effective remote
                            <span>
                                <button 
                                    type="button"
                                    className="md:ml-4 bg-black text-white px-4 md:py-2 py-1 text-xl rounded-4xl w-56"
                                >
                                    Get start
                                </button>
                            </span>
                            
                        </h1>
                    </div>

                    <div className='gap-2 grid md:grid-cols-2'>
                        <div className='bg-red-400 p-4 text-white rounded-4xl min-h-64'>
                            <h1 className='text-2xl font-roboto pt-16'>Best Selling <br /> Products </h1>

                            <div className='flex justify-between items-center pt-12'>
                                <div>
                                    <h1 className='text-xl font-roboto'>View Product</h1>
                                </div>
                                <div>
                                    <button 
                                        type="button"
                                        className='size-10 flex justify-center items-center bg-white rounded-full text-black'
                                    >
                                        <BsArrowUpRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className='bg-slate-200 p-4 text-white rounded-4xl min-h-64'>
                            <div className="flex -space-x-4 pt-10">
                                <img src="/images/image1.jpeg" className="w-14 rounded-full border-2 " />
                                <img src="/images/image2.jpeg" className="w-14 rounded-full border-2 " />
                                <img src="/images/image3.jpeg" className="w-14 rounded-full border-2 " />
                            </div>

                            <div className="pt-16 flex justify-end">
                                <button 
                                    type="button"
                                    className='px-4 py-2 text-sm font-semibold flex gap-2 items-center bg-white rounded-full text-black'
                                >
                                    LearnMore
                                    <BsArrowUpRight size={15} />
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
                <div>

                </div>
            </div>
            
            {/* coll 2 */}
            <div className=''>
                <div className="bg-[url('/images/bg2.jpeg')] relative bg-center bg-no-repeat bg-clip-content w-ful min-h-96 rounded-4xl">
                    <div className="absolute bottom-7 left-4">
                        <div className="flex gap-4 items-center font-roboto">
                            <div>
                                <button 
                                    type="button"
                                    className='size-10 flex justify-center items-center bg-white rounded-full text-black'
                                >
                                    <BsArrowUpRight size={20} />
                                </button>
                            </div>

                            <div>
                                <h1 className="text-white font-semibold text-xl">Take Care Your Skin</h1>
                                <p className="text-sm font-medium text-white">See Our Lotion Products</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-2 md:flex items-center">
                    <div className=" min-w-56 w-56 px-2">
                        <div className="flex -space-x-4 pt-7">
                            <img src="/images/image1.jpeg" className="size-10 rounded-full border-2 border-gray-200 " />
                            <img src="/images/image2.jpeg" className="size-10 rounded-full border-2 border-gray-200 " />
                            <img src="/images/image3.jpeg" className="size-10 rounded-full border-2 border-gray-200 " />
                        </div>

                        <div>
                            <h1 className="text-6xl font-medium font-roboto py-2">5.2K</h1>
                            <p className="text-sm font-medium">5 Star reviews from your clients</p>
                        </div>
                    </div>

                    <div className="w-full">
                        <h1 className="font-medium text-xl">innovative technology before your eyes</h1>

                        <div className="px-5 py-5 rounded-3xl bg-violet-500 mt-4">
                            <div className="flex justify-between items-center">
                                <button 
                                    type="button"
                                    className="px-4 py-2 text-sm font-semibold bg-white rounded-4xl flex items-center gap-2"
                                >
                                    <IoIosPlay />
                                    See Tutoriels
                                </button>

                                <button 
                                    type="button"
                                    className='size-9 flex justify-center items-center bg-black rounded-full text-white'
                                >
                                    <FaArrowRight />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Herosection
