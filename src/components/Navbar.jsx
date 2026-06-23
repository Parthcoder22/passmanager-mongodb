import React from 'react';

const Navbar = () => {
    return (
        <nav className="bg-pink-600 text-white shadow-md">
            <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo / Name */}
                <div className="text-2xl font-bold tracking-wider">
                    <span className='text-pink-200'>&lt;</span>
                    Pass<span className="text-pink-200">OP</span>
                    <span className='text-pink-200'>/&gt;</span>
                </div>

                {/* Navigation Links */}
                <ul className="flex space-x-6 font-medium">
                    <li>
                        <a href="#home" className="hover:text-pink-200 transition-colors hover:font-bold">Home</a>
                    </li>
                    <li>
                        <a href="#about" className="hover:text-pink-200 transition-colors hover:font-bold">About</a>
                    </li>
                    <li>
                        <a href="#contact" className="hover:text-pink-200 transition-colors hover:font-bold">Contact</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;