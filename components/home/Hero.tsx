"use client";

import Link from "next/link";
import { ArrowRight, Phone, Star } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] overflow-hidden py-20 px-3">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Left Content */}
                    <div className="space-y-6 z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-block bg-white px-4 py-2 rounded-full shadow-sm">
                                <span className="text-[#4CAF50]"> 10% Off on prescription medicines</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <h1 className="text-gray-900 text-4xl md:text-5xl lg:text-6xl font-bold">
                                Shree Chowdeshwari Medicals
                            </h1>
                            {/* Google Rating Stars */}
                            <div className="flex items-center gap-2 mt-4">
                                <div className="flex items-center gap-0.5">
                                    {[...Array(5)].map((_, i) => {
                                        const rating = 4.8;
                                        const starValue = i + 1;
                                        const isFullStar = starValue <= Math.floor(rating);
                                        
                                        return (
                                            <Star
                                                key={i}
                                                className={`w-5 h-5 ${
                                                    isFullStar
                                                        ? "fill-[#FFC107] text-[#FFC107]"
                                                        : "fill-gray-300 text-gray-300"
                                                }`}
                                            />
                                        );
                                    })}
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-900 font-semibold text-lg">4.8</span>
                                    <span className="text-gray-600 text-sm">(250+ Google Reviews)</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <p className="text-gray-700 text-xl">
                                Your health, our priority. Get medicines delivered to your doorstep in 30 minutes.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-wrap gap-4"
                        >
                            <a 
                                href="https://maps.app.goo.gl/E5xju53qwBzFzWyC8"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg flex items-center transition-colors"
                            >
                                Visit Now
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </a>
                            <a 
                                href="#contact"
                                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-100 px-8 py-3 rounded-lg flex items-center transition-colors"
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Contact Us
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex items-center gap-8 pt-4"
                        >
                            <div>
                                <div className="text-gray-900 text-2xl font-bold">10,000+</div>
                                <div className="text-gray-600">Products</div>
                            </div>
                            <div className="w-px h-12 bg-gray-300"></div>
                            <div>
                                <div className="text-gray-900 text-2xl font-bold">24/7</div>
                                <div className="text-gray-600">Available</div>
                            </div>
                            <div className="w-px h-12 bg-gray-300"></div>
                            <div>
                                <div className="text-gray-900 text-2xl font-bold">30 min</div>
                                <div className="text-gray-600">Delivery</div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Illustration */}
                    <div className="relative h-[300px] sm:h-[350px] md:h-[500px] mt-8 md:mt-0">
                        {/* Decorative circles */}
                        <div className="absolute top-4 right-4 md:top-10 md:right-10 w-32 h-32 md:w-64 md:h-64 bg-white/40 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10 w-24 h-24 md:w-48 md:h-48 bg-[#4CAF50]/30 rounded-full blur-2xl"></div>

                        {/* Main illustration placeholder - can be replaced with actual illustration */}
                        <div className="relative z-10 h-full flex items-center justify-center">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: 0.5 }}
                                className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 bg-white rounded-full flex items-center justify-center shadow-2xl"
                            >
                                <svg className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64" viewBox="0 0 200 200" fill="none">
                                    {/* Pharmacist icon */}
                                    <circle cx="100" cy="70" r="30" fill="#4CAF50" />
                                    <path d="M70 100 Q70 95 75 95 L125 95 Q130 95 130 100 L130 180 Q130 185 125 185 L75 185 Q70 185 70 180 Z" fill="#4CAF50" />
                                    <circle cx="85" cy="130" r="8" fill="white" />
                                    <circle cx="115" cy="130" r="8" fill="white" />
                                    <rect x="95" y="145" width="10" height="25" rx="2" fill="white" />
                                </svg>
                            </motion.div>
                        </div>

                        {/* Floating cards */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="absolute top-4 left-0 md:top-20 md:left-0 bg-white p-3 md:p-4 rounded-xl shadow-lg animate-bounce max-w-[160px] md:max-w-none z-10"
                        >
                            <div className="flex items-center gap-2 md:gap-3">
                                <div className="w-8 h-8 md:w-10 md:h-10 bg-[#FFE5E5] rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-xl md:text-2xl">💊</span>
                                </div>
                                <div className="min-w-0">
                                    <div className="text-gray-900 font-semibold text-sm md:text-base">Fast Delivery</div>
                                    <div className="text-gray-500 text-xs md:text-sm">30 minutes</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="absolute bottom-4 right-0 md:bottom-20 md:right-0 bg-white p-3 md:p-4 rounded-xl shadow-lg animate-bounce max-w-[160px] md:max-w-none z-10"
                            style={{ animationDelay: '1s' }}
                        >
                            <div className="flex items-center gap-2 md:gap-3">
                                <div className="w-8 h-8 md:w-10 md:h-10 bg-[#E8F4FF] rounded-lg flex items-center justify-center flex-shrink-0">
                                    <span className="text-xl md:text-2xl">✓</span>
                                </div>
                                <div className="min-w-0">
                                    <div className="text-gray-900 font-semibold text-sm md:text-base">Verified</div>
                                    <div className="text-gray-500 text-xs md:text-sm">100% Genuine</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
