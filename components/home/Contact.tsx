"use client";

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
    return (
        <div className="bg-white py-24 sm:py-32" id="contact">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Contact Us
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600">
                        Visit our store or get in touch with us for any queries.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 lg:grid-cols-2">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col justify-center rounded-2xl bg-gray-50 p-8 ring-1 ring-gray-200"
                    >
                        <h3 className="text-2xl font-bold tracking-tight text-gray-900 mb-6">
                            Get in Touch
                        </h3>
                        <dl className="space-y-6">
                            <div className="flex gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                                    <MapPin className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <dt className="sr-only">Address</dt>
                                    <dd className="text-base font-semibold leading-7 text-gray-900">Address</dd>
                                    <dd className="mt-1 text-base leading-7 text-gray-600">
                                        123 Medical Street, Health City<br />
                                        Bangalore, Karnataka 560001
                                    </dd>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                                    <Phone className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <dt className="sr-only">Phone</dt>
                                    <dd className="text-base font-semibold leading-7 text-gray-900">Phone</dd>
                                    <dd className="mt-1 text-base leading-7 text-gray-600">
                                        <a href="tel:+919876543210" className="hover:text-primary transition-colors">
                                            +91 98765 43210
                                        </a>
                                    </dd>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                                    <Mail className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <dt className="sr-only">Email</dt>
                                    <dd className="text-base font-semibold leading-7 text-gray-900">Email</dd>
                                    <dd className="mt-1 text-base leading-7 text-gray-600">
                                        <a href="mailto:info@shreechowdeshwari.com" className="hover:text-primary transition-colors">
                                            info@shreechowdeshwari.com
                                        </a>
                                    </dd>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                                    <Clock className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <dt className="sr-only">Hours</dt>
                                    <dd className="text-base font-semibold leading-7 text-gray-900">Opening Hours</dd>
                                    <dd className="mt-1 text-base leading-7 text-gray-600">
                                        Mon - Sat: 9:00 AM - 10:00 PM<br />
                                        Sun: 10:00 AM - 2:00 PM
                                    </dd>
                                </div>
                            </div>
                        </dl>
                    </motion.div>

                    {/* Google Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="relative h-full min-h-[400px] w-full overflow-hidden rounded-2xl bg-gray-100 ring-1 ring-gray-200"
                    >
                        <iframe
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '400px' }}
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31101.93345056412!2d77.74808975861606!3d12.988366986262287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae0e15a5fe7fcd%3A0x3f7a5cdabc8aede8!2sSree%20Chowdeshwari%20Medicals%20%26%20General%20Stores!5e0!3m2!1sen!2sin!4v1764424942916!5m2!1sen!2sin"
                            title="Google Map Location"
                            className="absolute inset-0"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
