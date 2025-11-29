import Link from "next/link";
import { Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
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
                                        <Link href="#medicines" className="text-sm leading-6 text-gray-300 hover:text-white">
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
                                {/* Placeholder for extra column or empty */}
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
