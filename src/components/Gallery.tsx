'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const galleryVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

const images = [
  '/afs.webp',
  '/afs1.webp',
  '/afs2.webp',
  '/afs3.webp',
  '/Antistatic flooring (1).webp',
  '/Antistatic flooring (2).webp',
  '/Antistatic flooring (3).webp',
  '/Antistatic flooring (4).webp',
  '/CAR PARK 3.webp',
  '/Cementious self leveling  underlay.webp',
  '/csu.webp',
  '/csu1.webp',
  '/csu2.webp',
  '/csu3.webp',
  '/decof.webp',
  '/Densification  polished concrete.webp',
  '/dfs.webp',
  '/dfs1.webp',
  '/dfs2.webp',
  '/dfs3.webp',
  '/Dpc.webp',
  '/DPC2.webp',
  '/Epoxy flooring 1.webp',
  '/Epoxy flooring 3.webp',
  '/Epoxy flooring.webp',
  '/Epoxy flooring2.webp',
  '/EPU.webp',
  '/epu1.webp',
  '/epu2.webp',
  '/er.webp',
  '/er1.webp',
  '/fef.webp',
  '/fef1.webp',
  '/fef2.webp',
  '/floor polishing.webp',
  '/Food grade Eoxy flooring.webp',
  '/mt.webp',
  '/mt2.webp',
  '/mt3.webp',
  '/parking-lot.webp',
  '/pcf.webp',
  '/pcf1.webp',
  '/pcf2.webp',
  '/pcf3.webp',
  '/pcp.webp',
  '/pcp1.webp',
  '/pcp2.webp',
  '/psc.webp',
  '/psc1.webp',
  '/psc2.webp',
  '/PU Car deck coating PU waterproof coating.webp',
  '/Pu car park  deck coating.webp',
  '/PU comcrete flooring.webp',
  '/PU dust proof coating Staircase coating.webp',
  '/PU wallcoating.webp',
  '/puc.webp',
  '/puc1.webp',
  '/puc2.webp',
  '/puc3.webp',
  '/PUCN.webp',
  '/Pwc.webp',
  '/sas.webp',
  '/sas1.webp',
  '/sas2.webp',
  '/sas3.webp',
  '/sealant 1.webp',
  '/sealant 3.webp',
  '/sealant filling.webp',
  '/selant application.webp',
  '/sign-neon-light-illuminated-inside.webp',
  '/Sinage marking.webp',
  '/Sinage marking1.webp',
  '/sm1.webp',
  '/sm2.webp',
  '/sm3.webp',
  '/smar1.webp',
  '/staircasePU.webp',
  '/sunteck.webp',
  '/telephone-612061_1280.webp',
  '/wall coating_edited.webp',
  '/wallc.webp',
  '/wallc1.webp',
  '/Waterproofing.webp',
  '/WhatsApp Image 2025-11-11 at 18.35.13_e98ca34b.webp',
  '/wp.webp',
  '/wp1.webp',
];

const videos = [
  '/v1.mp4',
  '/v2.mp4',
  '/v3.mp4',
  '/v4.mp4',
  '/v5.mp4',
  '/v6.mp4',
  '/v7.mp4',
  '/v8.mp4',
  '/v9.mp4',
  '/v10.mp4',
  '/v11.mp4',
  '/v12.mp4',
  '/v13.mp4',
  '/v14.mp4',
  '/v15.mp4',
  '/v16.mp4',
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'photos' | 'videos'>('photos');

  return (
    <section id="gallery" className="py-20 bg-marble texture-marble">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl font-bold text-center mb-8 text-gray-800"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Gallery
        </motion.h2>

        {/* Toggle Buttons */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setViewMode('photos')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                viewMode === 'photos'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Photos
            </button>
            <button
              onClick={() => setViewMode('videos')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                viewMode === 'videos'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Videos
            </button>
          </div>
        </div>

        {viewMode === 'photos' ? (
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 auto-rows-[140px] sm:auto-rows-[200px]"
            variants={galleryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {images.map((image, index) => (
              <motion.div
                key={index}
                className={`relative overflow-hidden rounded-lg shadow-lg cursor-pointer group ${
                  index % 7 === 0 ? 'row-span-2' : index % 5 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(image)}
              >
                <Image
                  src={image}
                  alt={`Flooring project ${index + 1}`}
                  title={`Flooring Project ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            variants={galleryVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {videos.map((video, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group aspect-video"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedVideo(video)}
              >
                <video
                  src={video}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  muted
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="relative max-w-4xl max-h-full"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          >
            <Image
              src={selectedImage}
              alt="Enlarged flooring project"
              title="Enlarged Flooring Project"
              width={800}
              height={600}
              className="rounded-lg object-contain"
            />
            <button
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Modal for video */}
      {selectedVideo && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedVideo(null)}
        >
          <motion.div
            className="relative max-w-4xl max-h-full"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          >
            <video
              src={selectedVideo}
              controls
              className="rounded-lg w-full h-auto max-h-[80vh] object-contain"
              autoPlay
            />
            <button
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
              onClick={() => setSelectedVideo(null)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
