import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='relative text-center py-20 px-4 overflow-hidden'>
            
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-50 via-white to-blue-50 blur-2xl opacity-70"></div>

            <div className='flex flex-col gap-6 max-w-3xl mx-auto'>
                
                <span className='mx-auto px-5 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-[#6A38C2] text-sm font-semibold shadow-sm'>
                    🚀 Next Generation Hiring Platform
                </span>

                <h1 className='text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900'>
                    Search, Apply & <br />
                    Get Your{" "}
                    <span className='bg-gradient-to-r from-[#6A38C2] to-purple-500 bg-clip-text text-transparent'>
                        Dream Jobs
                    </span>
                </h1>

                <p className='text-gray-500 text-lg max-w-xl mx-auto'>
                    Discover opportunities tailored for you. Faster hiring, smarter matching, and better careers.
                </p>

                {/* Search Box */}
                <div className='flex items-center w-full md:w-[70%] mx-auto mt-4 
                    backdrop-blur-lg bg-white/70 border border-gray-200 
                    shadow-xl rounded-full px-4 py-2 gap-3
                    focus-within:ring-2 focus-within:ring-purple-400 transition-all'>

                    <input
                        type="text"
                        placeholder='Find your dream jobs...'
                        onChange={(e) => setQuery(e.target.value)}
                        className='flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 px-2'
                    />

                    <Button 
                        onClick={searchJobHandler} 
                        className="rounded-full bg-gradient-to-r from-[#6A38C2] to-purple-500 
                        hover:scale-105 hover:shadow-lg transition-all duration-200"
                    >
                        <Search className='h-5 w-5 text-white' />
                    </Button>
                </div>

            </div>
        </div>
    )
}

export default HeroSection