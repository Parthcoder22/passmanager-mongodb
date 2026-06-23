import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-pink-600 text-white shadow-inner mt-auto">
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
                {/* Logo / Branding */}
                <div className="text-xl font-bold tracking-wider">
                    Pass<span className="text-pink-200">OP</span>
                </div>

                {/* Copyright & Credit */}
                <div className="text-sm font-medium tracking-wide flex items-center gap-1.5 text-pink-50">
                    <span>Created with</span>
                    <span className="text-pink-200 text-base animate-pulse">❤️</span>
                    <span>by <span className="font-bold underline decoration-pink-300 underline-offset-4">Parth</span></span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;