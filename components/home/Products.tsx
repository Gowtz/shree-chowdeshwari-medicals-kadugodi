import Image from "next/image";
import { ShoppingCart } from "lucide-react";

const products = [
    {
        id: 1,
        name: "Digital Thermometer",
        category: "Healthcare Devices",
        price: "$12.99",
        imageSrc: "https://placehold.co/300x300/e2e8f0/1e293b?text=Thermometer",
    },
    {
        id: 2,
        name: "Vitamin C Supplements",
        category: "Vitamins & Supplements",
        price: "$24.50",
        imageSrc: "https://placehold.co/300x300/e2e8f0/1e293b?text=Vitamin+C",
    },
    {
        id: 3,
        name: "N95 Face Mask (Pack of 5)",
        category: "Personal Care",
        price: "$9.99",
        imageSrc: "https://placehold.co/300x300/e2e8f0/1e293b?text=Face+Mask",
    },
    {
        id: 4,
        name: "First Aid Kit",
        category: "Emergency Care",
        price: "$35.00",
        imageSrc: "https://placehold.co/300x300/e2e8f0/1e293b?text=First+Aid",
    },
];

export function Products() {
    return (
        <div className="bg-gray-50 py-24 sm:py-32" id="products">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Featured Products
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600">
                        Check out our most popular healthcare products and medicines.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-4">
                    {products.map((product) => (
                        <article
                            key={product.id}
                            className="flex flex-col items-start justify-between bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="relative w-full aspect-square overflow-hidden rounded-xl bg-gray-100">
                                {/* Using a standard img tag for external placeholder to avoid Next.js config issues for now, 
                    but in production should use Next Image with configured domains */}
                                <img
                                    src={product.imageSrc}
                                    alt={product.name}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            </div>
                            <div className="mt-4 flex w-full justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                                        <a href="#">
                                            <span className="absolute inset-0" />
                                            {product.name}
                                        </a>
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                        {product.category}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 flex w-full items-center justify-between">
                                <p className="text-xl font-bold text-primary">{product.price}</p>
                                <button className="rounded-full bg-primary/10 p-2 text-primary hover:bg-primary hover:text-white transition-colors z-10">
                                    <ShoppingCart className="h-5 w-5" />
                                    <span className="sr-only">Add to cart</span>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
