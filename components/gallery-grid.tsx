'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

/**
 * Category filter and lightbox for the gallery. The items are passed in from
 * the server page so the full list is in the initial HTML.
 */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(items.map((item) => item.category)))];
  const filteredImages =
    activeCategory === 'All' ? items : items.filter((item) => item.category === activeCategory);
  const activeImage = items.find((item) => item.id === selectedImage);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              activeCategory === category
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white text-foreground border border-border hover:border-primary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 mb-12">
        {filteredImages.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedImage(item.id)}
            className="break-inside-avoid mb-4 w-full text-left cursor-pointer group relative overflow-hidden rounded-xl"
          >
            <div className="relative w-full bg-gradient-to-br from-primary/20 to-primary/5 aspect-square flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
              <span aria-hidden="true">{item.image}</span>
            </div>
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <div className="text-white">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-white/80">{item.category}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {filteredImages.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No images found in this category.</p>
        </div>
      )}

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
        >
          <div className="relative max-w-2xl w-full">
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close"
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="bg-white rounded-lg p-6">
              <div
                aria-hidden="true"
                className="flex items-center justify-center text-8xl mb-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg aspect-video"
              >
                {activeImage.image}
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">{activeImage.title}</h2>
              <p className="text-muted-foreground mb-4">{activeImage.category}</p>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const index = items.findIndex((item) => item.id === selectedImage);
                    const previous = items[index - 1] ?? items[items.length - 1];
                    setSelectedImage(previous.id);
                  }}
                  className="flex-1 px-4 py-2 bg-secondary text-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const index = items.findIndex((item) => item.id === selectedImage);
                    const next = items[index + 1] ?? items[0];
                    setSelectedImage(next.id);
                  }}
                  className="flex-1 px-4 py-2 bg-secondary text-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
