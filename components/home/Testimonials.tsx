"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

// Types for Google Reviews
interface Review {
    author_name: string;
    rating: number;
    text: string;
    profile_photo_url: string;
    relative_time_description: string;
}

const mockReviews: Review[] = [
    {
        author_name: "John Doe",
        rating: 5,
        text: "Excellent service and very helpful staff. They always have the medicines I need.",
        profile_photo_url: "https://ui-avatars.com/api/?name=John+Doe&background=random",
        relative_time_description: "a week ago",
    },
    {
        author_name: "Jane Smith",
        rating: 5,
        text: "Best pharmacy in the area. Quick delivery and genuine products.",
        profile_photo_url: "https://ui-avatars.com/api/?name=Jane+Smith&background=random",
        relative_time_description: "2 weeks ago",
    },
    {
        author_name: "Robert Johnson",
        rating: 4,
        text: "Good experience overall. The pharmacist was very knowledgeable.",
        profile_photo_url: "https://ui-avatars.com/api/?name=Robert+Johnson&background=random",
        relative_time_description: "a month ago",
    },
];

export function Testimonials() {
    const [reviews, setReviews] = useState<Review[]>(mockReviews);
    const [loading, setLoading] = useState(false); // Set to true when implementing real API

    // TODO: Implement real Google Places API fetch
    // useEffect(() => {
    //   async function fetchReviews() {
    //     try {
    //       const response = await fetch('/api/reviews');
    //       const data = await response.json();
    //       if (data.reviews) setReviews(data.reviews);
    //     } catch (error) {
    //       console.error("Failed to fetch reviews", error);
    //     }
    //   }
    //   fetchReviews();
    // }, []);

    return (
        <div className="bg-white py-24 sm:py-32" id="testimonials">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-lg font-semibold leading-8 tracking-tight text-primary">
                        Testimonials
                    </h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        What our customers say
                    </p>
                </div>
                <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className="rounded-2xl bg-gray-50 p-8 text-sm leading-6 ring-1 ring-gray-900/5"
                            >
                                <div className="flex items-center gap-x-4">
                                    <img
                                        className="h-10 w-10 rounded-full bg-gray-50"
                                        src={review.profile_photo_url}
                                        alt=""
                                    />
                                    <div>
                                        <div className="font-semibold text-gray-900">
                                            {review.author_name}
                                        </div>
                                        <div className="text-gray-600">{review.relative_time_description}</div>
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center gap-1 text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-current" : "text-gray-300"}`} />
                                    ))}
                                </div>
                                <blockquote className="mt-4 text-gray-900">
                                    <p>{`"${review.text}"`}</p>
                                </blockquote>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
