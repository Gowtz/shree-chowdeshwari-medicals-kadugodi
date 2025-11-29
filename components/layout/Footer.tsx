import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                                SC
                            </div>
                            <span className="text-xl font-bold">Shree Chowdeshwari</span>
                        </div>
                        <p className="text-sm leading-6 text-gray-300">
                            Your trusted partner for health and wellness. Quality medicines, expert care.
                        </p>
                        <div className="flex space-x-6">
                            <Link href="#" className="text-gray-400 hover:text-white">
                                <span className="sr-only">Facebook</span>
                                <Facebook className="h-6 w-6" aria-hidden="true" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white">
                                <span className="sr-only">Instagram</span>
                                <Instagram className="h-6 w-6" aria-hidden="true" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white">
                                <span className="sr-only">Twitter</span>
                                <Twitter className="h-6 w-6" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">Quick Links</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <Link href="#" className="text-sm leading-6 text-gray-300 hover:text-white">
                                            Home
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#about" className="text-sm leading-6 text-gray-300 hover:text-white">
                                            About Us
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#products" className="text-sm leading-6 text-gray-300 hover:text-white">
                                            Medicines
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="#contact" className="text-sm leading-6 text-gray-300 hover:text-white">
                                            Contact
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white">Contact</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li className="flex items-center gap-2 text-sm leading-6 text-gray-300">
                                        <MapPin className="h-5 w-5 text-primary" />
                                        123 Medical Street, Health City
                                    </li>
                                    <li className="flex items-center gap-2 text-sm leading-6 text-gray-300">
                                        <Phone className="h-5 w-5 text-primary" />
                                        +91 98765 43210
                                    </li>
                                    <li className="flex items-center gap-2 text-sm leading-6 text-gray-300">
                                        <Mail className="h-5 w-5 text-primary" />
                                        info@shreechowdeshwari.com
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-10 md:mt-0">
                            <h3 className="text-sm font-semibold leading-6 text-white mb-6">Location</h3>
                            <div className="h-48 w-full rounded-lg overflow-hidden bg-gray-800">
                                {/* Google Maps Embed */}
                                <iframe
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                    src="https://maps.google.com/maps?q=Shree%20Chowdeshwari%20Medicals&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                    title="Google Map Location"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-400">
                        &copy; {new Date().getFullYear()} Shree Chowdeshwari Medicals. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
