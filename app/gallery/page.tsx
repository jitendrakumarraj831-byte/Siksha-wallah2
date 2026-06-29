'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useState } from 'react';
import { X } from 'lucide-react';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      title: 'Campus Overview',
      category: 'Campus',
      image: '📚',
    },
    {
      id: 2,
      title: 'Student Interaction',
      category: 'Events',
      image: '👥',
    },
    {
      id: 3,
      title: 'Counseling Session',
      category: 'Sessions',
      image: '💼',
    },
    {
      id: 4,
      title: 'Workshop Event',
      category: 'Events',
      image: '🎓',
    },
    {
      id: 5,
      title: 'Library Resources',
      category: 'Facilities',
      image: '📖',
    },
    {
      id: 6,
      title: 'Student Success',
      category: 'Success',
      image: '🏆',
    },
    {
      id: 7,
      title: 'Classroom Sessions',
      category: 'Campus',
      image: '🏫',
    },
    {
      id: 8,
      title: 'Networking Events',
      category: 'Events',
      image: '🤝',
    },
    {
      id: 9,
      title: 'Student Achievement',
      category: 'Success',
      image: '⭐',
    },
    {
      id: 10,
      title: 'Seminar Hall',
      category: 'Facilities',
      image: '🎤',
    },
    {
      id: 11,
      title: 'Career Fair',
      category: 'Events',
      image: '📋',
    },
    {
      id: 12,
      title: 'Group Photo',
      category: 'Campus',
      image: '📷',
    },
  ];

  const categories = ['All', ...Array.from(new Set(galleryImages.map((img) => img.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Explore moments from our campus, events, and student success stories.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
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

          {/* Gallery Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 mb-12">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image.id)}
                className="break-inside-avoid mb-4 cursor-pointer group relative overflow-hidden rounded-xl"
              >
                <div className="relative w-full bg-gradient-to-br from-primary/20 to-primary/5 aspect-square flex items-center justify-center text-6xl hover:scale-110 transition-transform duration-300">
                  {image.image}
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="text-white">
                    <p className="font-semibold">{image.title}</p>
                    <p className="text-sm text-white/80">{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No images found in this category.</p>
            </div>
          )}
        </div>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-2xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 -right-10 text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="bg-white rounded-lg p-6">
              {(() => {
                const image = galleryImages.find((img) => img.id === selectedImage);
                return (
                  <>
                    <div className="flex items-center justify-center text-8xl mb-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg aspect-video">
                      {image?.image}
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">{image?.title}</h2>
                    <p className="text-muted-foreground mb-4">{image?.category}</p>

                    {/* Navigation */}
                    <div className="flex gap-4">
                      <button
                        onClick={() => {
                          const index = galleryImages.findIndex((img) => img.id === selectedImage);
                          const prevImage = galleryImages[index - 1] || galleryImages[galleryImages.length - 1];
                          setSelectedImage(prevImage.id);
                        }}
                        className="flex-1 px-4 py-2 bg-secondary text-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => {
                          const index = galleryImages.findIndex((img) => img.id === selectedImage);
                          const nextImage = galleryImages[index + 1] || galleryImages[0];
                          setSelectedImage(nextImage.id);
                        }}
                        className="flex-1 px-4 py-2 bg-secondary text-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
