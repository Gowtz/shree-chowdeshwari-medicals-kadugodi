import Link from "next/link";
import { Facebook, Twitter, Instagram, Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Company Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center text-white font-bold shadow-md">
                                SC
                            </div>
                            <span className="text-xl font-bold">Shree Chowdeshwari Medicals</span>
                        </div>
                        <p className="text-sm leading-6 text-gray-300">
                            Your trusted partner for health and wellness. Quality medicines, expert care, and reliable service for all your healthcare needs.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Facebook</span>
                                <Facebook className="h-5 w-5" aria-hidden="true" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Instagram</span>
                                <Instagram className="h-5 w-5" aria-hidden="true" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Twitter</span>
                                <Twitter className="h-5 w-5" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white mb-6">Quick Links</h3>
                        <ul role="list" className="space-y-4">
                            <li>
                                <Link href="/" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="#why-choose-us" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Why Choose Us
                                </Link>
                            </li>
                            <li>
                                <Link href="#categories" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Categories
                                </Link>
                            </li>
                            <li>
                                <Link href="#testimonials" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Testimonials
                                </Link>
                            </li>
                            <li>
                                <Link href="#contact" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white mb-6">Categories</h3>
                        <ul role="list" className="space-y-4">
                            <li>
                                <Link href="#categories" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Medicines
                                </Link>
                            </li>
                            <li>
                                <Link href="#categories" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Personal Care
                                </Link>
                            </li>
                            <li>
                                <Link href="#categories" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Health & Wellness
                                </Link>
                            </li>
                            <li>
                                <Link href="#categories" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Baby & Mom Care
                                </Link>
                            </li>
                            <li>
                                <Link href="#categories" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    Devices & Tools
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-white mb-6">Contact Info</h3>
                        <ul role="list" className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                                <a href="tel:+919876543210" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    +91 98765 43210
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                                <a href="mailto:info@chowdeshwarimedicals.com" className="text-sm leading-6 text-gray-300 hover:text-white transition-colors">
                                    info@chowdeshwarimedicals.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                                <a 
                                    href="https://maps.app.goo.gl/E5xju53qwBzFzWyC8"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm leading-6 text-gray-300 hover:text-white transition-colors"
                                >
                                    View on Map
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                                <div className="text-sm leading-6 text-gray-300">
                                    <div>Mon - Sat: 9:00 AM - 9:00 PM</div>
                                    <div>Sunday: 10:00 AM - 8:00 PM</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/10 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs leading-5 text-gray-400">
                            &copy; {new Date().getFullYear()} Shree Chowdeshwari Medicals. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-xs text-gray-400">
                            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
