"use client";

import { Truck, ShieldCheck, Clock, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        name: "Fast Delivery",
        description:
            "We ensure your medicines reach you on time, every time. Express delivery available for emergencies.",
        icon: Truck,
    },
    {
        name: "Genuine Products",
        description:
            "100% authentic medicines sourced directly from manufacturers. Quality you can trust.",
        icon: ShieldCheck,
    },
    {
        name: "24/7 Support",
        description:
            "Our pharmacists are available round the clock to answer your queries and provide assistance.",
        icon: Clock,
    },
    {
        name: "Expert Care",
        description:
            "Get personalized health advice and medication counseling from our experienced pharmacists.",
        icon: HeartPulse,
    },
];

export function Features() {
    return (
        <div className="bg-white py-24 sm:py-32" id="why-choose-us">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-primary">
                        Why Choose Us
                    </h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Everything you need for your health
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        We are committed to providing the best healthcare services to our community.
                        Here is why thousands of customers trust Shree Chowdeshwari Medicals.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative pl-16 group"
                            >
                                <dt className="text-base font-semibold leading-7 text-gray-900">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary transition-colors group-hover:bg-primary-600">
                                        <feature.icon
                                            className="h-6 w-6 text-white"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-gray-600">
                                    {feature.description}
                                </dd>
                            </motion.div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
