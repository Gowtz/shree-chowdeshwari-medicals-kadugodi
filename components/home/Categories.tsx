"use client";

import { Card } from "@/components/ui/card";
import { Pill, Heart, Sparkles, Baby, Bandage, Dumbbell, LucideIcon } from "lucide-react";
import { categoriesData } from "@/data/categories";

// Map icon names to actual icon components
const iconMap: Record<string, LucideIcon> = {
  Pill,
  Heart,
  Sparkles,
  Baby,
  Bandage,
  Dumbbell,
};

export function Categories() {
  return (
    <section id="categories" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-gray-900 mb-2">Shop by Category</h2>
            <p className="text-gray-600">Browse our wide range of healthcare products</p>
          </div>
          <button className="text-[#4CAF50] hover:underline hidden md:block">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoriesData.categories.map((category) => {
            const IconComponent = iconMap[category.icon];
            return (
              <Card
                key={category.id}
                className="group cursor-pointer border-0 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="p-6 text-center space-y-3">
                  <div
                    className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: category.color }}
                  >
                    {IconComponent && (
                      <IconComponent
                        className="w-8 h-8"
                        style={{ color: category.iconColor }}
                      />
                    )}
                  </div>
                  <div>
                    <div className="text-gray-900">{category.name}</div>
                    <p className="text-gray-500 mt-1">{category.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
