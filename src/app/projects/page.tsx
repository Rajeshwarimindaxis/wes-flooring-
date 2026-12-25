'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import Hero from '@/components/Hero';
import { X, Play, ImageIcon, Video, ZoomIn, MapPin } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  location: string;
  description: string;
  image: string;
}

interface GalleryItem {
  id: number;
  name: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 4,
    title: 'Cipy - Daicec',
    location: 'Bkc (Mumbai)',
    description: 'Special traffic coating and car park flooring application completed on behalf of the manufacturer at Daicec Bandra Kurla Complex, over 10,000 sqm.',
    image: '/CAR PARK 3.webp',
  },
  {
    id: 5,
    title: 'Pipl - Infosys Ltd',
    location: 'Hinjewadi Pune',
    description: '500-micron Pu Roller Coating applied to staircases and frequent movement areas (15 floors × 4 staircases).',
    image: '/staircasePU.webp',
  },
  {
    id: 6,
    title: 'Chemsol - Wexford Pharma',
    location: 'Karnataka',
    description: 'Cipothane Sl 1000 Chemical Resistant Flooring with floor-to-wall coving system completed in 2020 in Karnataka region.',
    image: '/98ffb219-930d-4ca9-9a8c-914e59590234_JPG.webp',
  },
  {
    id: 1,
    title: 'Sidhivinayak Fertilizer',
    location: 'Pune',
    description: 'Food and Pharma Company has successfully completed Pu Wall Coating and Pu Roll-on Coating with Coving/Skirting wall-to-floor integration.',
    image: '/wall coating_edited.webp',
  },
  {
    id: 2,
    title: 'Rnk - Alfa Lavel',
    location: 'Pune',
    description: '3-stage densification and polishing completed for 5000 sqm area in the new building.',
    image: '/floor polishing.webp',
  },
  {
    id: 3,
    title: 'Suntech Hightech',
    location: 'Pune',
    description: 'Completed Epoxy Self-Level Flooring over 1000 sqm in the new warehouse area.',
    image: '/sunteck.webp',
  },
  {
    id: 7,
    title: 'Suhana Masale',
    location: 'Pune',
    description: 'Completed flooring works for Suhana Masale facility in Pune.',
    image: '/suhana.webp',
  },
];

const galleryItems: GalleryItem[] = [
  { id: 1, name: 'Epoxy Flooring', image: '/Epoxy flooring.webp' },
  { id: 2, name: 'Epoxy Flooring ', image: '/Epoxy flooring 1.webp' },
  { id: 3, name: 'Epoxy Flooring ', image: '/Epoxy flooring2.webp' },
  { id: 4, name: 'PU Concrete Flooring', image: '/pcf.webp' },
  { id: 5, name: 'PU Concrete Flooring ', image: '/pcf1.webp' },
  { id: 6, name: 'PU Concrete Flooring ', image: '/pcf2.webp' },
  { id: 7, name: 'PU Concrete Flooring ', image: '/pcf3.webp' },
  { id: 8, name: 'Antistatic Flooring', image: '/Antistatic flooring (1).webp' },
  { id: 9, name: 'Antistatic Flooring ', image: '/Antistatic flooring (2).webp' },
  { id: 10, name: 'Antistatic Flooring ', image: '/Antistatic flooring (3).webp' },
  { id: 11, name: 'Antistatic Flooring ', image: '/Antistatic flooring (4).webp' },
  { id: 12, name: 'Decorative Flooring', image: '/decof.webp' },
  { id: 13, name: 'Decorative Flooring ', image: '/dfs1.webp' },
  { id: 14, name: 'Decorative Flooring ', image: '/dfs2.webp' },
  { id: 15, name: 'Decorative Flooring ', image: '/dfs3.webp' },
  { id: 16, name: 'Densification Polished Concrete', image: '/Densification  polished concrete.webp' },
  { id: 17, name: 'Densification Polished Concrete ', image: '/DPC2.webp' },
  { id: 18, name: 'EPU Flooring', image: '/EPU.webp' },
  { id: 19, name: 'EPU Flooring', image: '/epu1.webp' },
  { id: 20, name: 'EPU Flooring ', image: '/epu2.webp' },
  { id: 21, name: 'Food Grade Epoxy Flooring', image: '/fef.webp' },
  { id: 22, name: 'Food Grade Epoxy Flooring ', image: '/fef1.webp' },
  { id: 23, name: 'Food Grade Epoxy Flooring ', image: '/fef2.webp' },
  { id: 24, name: 'Micro Topping', image: '/mt.webp' },
  { id: 25, name: 'Micro Topping ', image: '/mt2.webp' },
  { id: 26, name: 'Micro Topping ', image: '/mt3.webp' },
  { id: 27, name: 'PU Car Park Coating', image: '/pcp.webp' },
  { id: 28, name: 'PU Car Park Coating ', image: '/pcp1.webp' },
  { id: 29, name: 'PU Car Park Coating ', image: '/pcp2.webp' },
  { id: 30, name: 'PU Dust Proof Coating', image: '/staircasePU.webp' },
  { id: 53, name: 'PU Dust Proof Coating', image: '/pu-dust-proof-coating.webp' },
  { id: 31, name: 'PU Wall Coating', image: '/PU wallcoating.webp' },
  { id: 32, name: 'PU Waterproof Coating', image: '/puc.webp' },
  { id: 33, name: 'PU Waterproof Coating ', image: '/puc1.webp' },
  { id: 34, name: 'PU Waterproof Coating ', image: '/puc2.webp' },
  { id: 35, name: 'PU Waterproof Coating ', image: '/puc3.webp' },
  { id: 36, name: 'Sealant Application', image: '/sealant 1.webp' },
  { id: 37, name: 'Sealant Application ', image: '/sealant 3.webp' },
  { id: 38, name: 'Sealant Application ', image: '/sealant filling.webp' },
  { id: 39, name: 'Sealant Application ', image: '/selant application.webp' },
  { id: 40, name: 'Sinage Marking', image: '/Sinage marking.webp' },
  { id: 41, name: 'Sinage Marking ', image: '/Sinage marking1.webp' },
  { id: 42, name: 'Sinage Marking ', image: '/sm1.webp' },
  { id: 43, name: 'Sinage Marking ', image: '/sm2.webp' },
  { id: 44, name: 'Sinage Marking ', image: '/sm3.webp' },
  { id: 45, name: 'Waterproofing', image: '/Waterproofing.webp' },
  { id: 46, name: 'Cementitious Self Leveling Underlay', image: '/csu.webp' },
  { id: 47, name: 'Cementitious Self Leveling Underlay ', image: '/csu1.webp' },
  { id: 48, name: 'Cementitious Self Leveling Underlay ', image: '/csu2.webp' },
  { id: 49, name: 'Cementitious Self Leveling Underlay ', image: '/csu3.webp' },
  { id: 50, name: 'Epoxy Re surface / Floor Repair Service', image: '/er.webp' },
  { id: 51, name: 'Epoxy Re surface / Floor Repair Service ', image: '/er1.webp' },
  { id: 52, name: 'Epoxy Re surface / Floor Repair Service', image: '/sunteck.webp' },
];

const modalVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.28 },
  },
};

type MediaType = 'photos' | 'videos';

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  title: string;
}

const mediaItems: MediaItem[] = [
  // Photos
  ...galleryItems.map(item => ({
    id: `photo-${item.id}`,
    type: 'image' as const,
    src: item.image,
    title: item.name.trim(),
  })),
  // Videos
  ...Array.from({ length: 16 }, (_, i) => ({
    id: `video-${i + 1}`,
    type: 'video' as const,
    src: `/v${i + 1}.mp4`,
    title: `Project Video ${i + 1}`,
  })),
];

const photoGroups = (() => {
  const groupMap = new Map<string, MediaItem[]>();
  mediaItems
    .filter((item) => item.type === 'image')
    .forEach((item) => {
      if (!groupMap.has(item.title)) {
        groupMap.set(item.title, []);
      }
      groupMap.get(item.title)!.push(item);
    });
  return Array.from(groupMap.entries()).map(([title, items]) => ({
    title,
    items,
  }));
})();

const videoItems = mediaItems.filter((item) => item.type === 'video');
const photoCount = galleryItems.length;
const videoCount = 16;

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [activeTab, setActiveTab] = useState<MediaType>('photos');

  return (
    <>
      <Navbar />
      <Hero
        title="Our Completed Projects"
        subtitle="Delivering excellence, one floor at a time."
        backgroundImage="/IMG-20251111-WA0058[1].webp"
        height="h-[320px] sm:h-[360px]"
        enableSlider={false}
        showScrollIndicator={false}
      />

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--primary)] mb-2">
              <span className="w-6 h-[2px] bg-[var(--primary)] inline-block"></span>
              Featured Installations
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Project <span className="text-[var(--primary)]">Showcase</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="cursor-pointer group relative bg-white rounded-xl sm:rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-[var(--primary)]/40 overflow-hidden transition-all duration-300 flex flex-col"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-36 sm:h-56 lg:h-64 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    title={project.title}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-5 text-white">
                    <p className="text-[11px] sm:text-sm leading-relaxed line-clamp-3">{project.description}</p>
                  </div>
                </div>
                <div className="p-3 sm:p-5 flex items-center justify-between gap-2 sm:gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-base lg:text-lg font-bold text-gray-900 group-hover:text-[var(--primary)] transition-colors truncate">
                      {project.title}
                    </h3>
                    <p className="text-[var(--primary)] text-[11px] sm:text-xs lg:text-sm font-medium inline-flex items-center gap-1 mt-0.5 truncate max-w-full">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </p>
                  </div>
                  <span className="hidden sm:flex w-9 h-9 rounded-full bg-gray-100 group-hover:bg-[var(--primary)] text-gray-600 group-hover:text-white items-center justify-center flex-shrink-0 transition-colors">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div className="h-1 w-0 bg-[var(--primary)] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--primary)] mb-2">
              <span className="w-6 h-[2px] bg-[var(--primary)] inline-block"></span>
              Work Portfolio
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Our <span className="text-[var(--primary)]">Gallery</span>
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl mx-auto">
              Explore completed industrial, commercial, and specialty flooring surfaces across our projects.
            </p>
          </motion.div>

          {/* Toggle Buttons */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-white border border-gray-200 rounded-full p-1.5 shadow-md">
              <button
                type="button"
                onClick={() => setActiveTab('photos')}
                className={`inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                  activeTab === 'photos'
                    ? 'bg-[var(--primary)] text-white shadow-sm'
                    : 'text-gray-700 hover:text-[var(--primary)]'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Photos</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    activeTab === 'photos' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {photoCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('videos')}
                className={`inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
                  activeTab === 'videos'
                    ? 'bg-[var(--primary)] text-white shadow-sm'
                    : 'text-gray-700 hover:text-[var(--primary)]'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Videos</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    activeTab === 'videos' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {videoCount}
                </span>
              </button>
            </div>
          </div>

          {/* Grouped Photos or Videos Grid */}
          {activeTab === 'photos' ? (
            <motion.div
              key="photos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-12 w-full"
            >
              {photoGroups.map((group) => (
                <div
                  key={group.title}
                  className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6"
                >
                  {/* Category Name Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3.5 mb-5">
                    <div className="flex items-center gap-3">
                      <span className="w-1.5 h-7 rounded-full bg-[var(--primary)] flex-shrink-0" />
                      <h4 className="text-lg sm:text-xl font-bold text-gray-900">
                        {group.title}
                      </h4>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                      {group.items.length} {group.items.length === 1 ? 'Photo' : 'Photos'}
                    </span>
                  </div>

                  {/* Photos Grid Below Category Name */}
                  <div
                    className={
                      group.items.length === 1
                        ? 'flex justify-center'
                        : 'grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5'
                    }
                  >
                    {group.items.map((item, index) => (
                      <motion.div
                        key={item.id}
                        className={`cursor-pointer group relative bg-white rounded-xl border-2 border-[var(--primary)]/85 hover:border-[var(--primary)] p-1.5 sm:p-2 shadow-sm hover:shadow-xl transition-all duration-300 ${
                          group.items.length === 1
                            ? 'w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]'
                            : ''
                        }`}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: (index % 3) * 0.05 }}
                        whileHover={{ y: -4 }}
                        onClick={() => setSelectedMedia(item)}
                      >
                        <div className="relative h-32 sm:h-52 lg:h-60 w-full overflow-hidden rounded-lg border-2 border-[var(--brand-dark)]/25 bg-gray-100">
                          <Image
                            src={item.src}
                            alt={`${item.title} - Photo ${index + 1}`}
                            title={`${item.title} - Photo ${index + 1}`}
                            fill
                            sizes="(max-width: 1024px) 50vw, 33vw"
                            className="object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 flex items-end justify-end p-2.5">
                            <span className="p-2 rounded-full bg-[var(--primary)] text-white shadow-md opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                              <ZoomIn className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 w-full"
            >
              {videoItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="cursor-pointer group relative bg-white rounded-xl border-2 border-[var(--primary)]/85 hover:border-[var(--primary)] p-1.5 sm:p-2.5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedMedia(item)}
                >
                  <div className="relative h-32 sm:h-52 lg:h-60 w-full overflow-hidden rounded-lg border-2 border-[var(--brand-dark)]/30 bg-[var(--brand-dark)]">
                    <video
                      src={item.src}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      muted
                      preload="metadata"
                      playsInline
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[var(--primary)] group-hover:bg-[var(--primary-dark)] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300">
                        <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                      </span>
                    </div>
                  </div>
                  <div className="pt-2.5 pb-0.5 px-1.5 flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-800 group-hover:text-[var(--primary)] transition-colors truncate">
                      {item.title}
                    </p>
                    <Play className="w-3.5 h-3.5 text-[var(--primary)] flex-shrink-0" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full bg-[var(--brand-dark)] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full max-h-[75vh] bg-black flex items-center justify-center">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  title={selectedProject.title}
                  width={1200}
                  height={800}
                  className="w-full max-h-[75vh] object-contain"
                />
                <button
                  type="button"
                  aria-label="Close project preview"
                  className="absolute top-3 right-3 bg-black/60 hover:bg-[var(--primary)] text-white rounded-full p-2.5 transition-colors"
                  onClick={() => setSelectedProject(null)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-xl font-bold">{selectedProject.title}</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--primary)] text-white">
                    {selectedProject.location}
                  </span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{selectedProject.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Media Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full bg-[var(--brand-dark)] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-2.5 text-white">
                  {selectedMedia.type === 'image' ? (
                    <ImageIcon className="w-4 h-4 text-[var(--primary)]" />
                  ) : (
                    <Play className="w-4 h-4 text-[var(--primary)]" fill="currentColor" />
                  )}
                  <h3 className="font-semibold text-base sm:text-lg">{selectedMedia.title}</h3>
                </div>
                <button
                  type="button"
                  aria-label="Close media preview"
                  className="bg-white/10 hover:bg-[var(--primary)] text-white rounded-full p-2 transition-colors"
                  onClick={() => setSelectedMedia(null)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-black flex items-center justify-center">
                {selectedMedia.type === 'image' ? (
                  <Image
                    src={selectedMedia.src}
                    alt={selectedMedia.title}
                    title={selectedMedia.title}
                    width={1200}
                    height={800}
                    className="w-full max-h-[78vh] object-contain"
                  />
                ) : (
                  <video
                    src={selectedMedia.src}
                    controls
                    autoPlay
                    className="w-full max-h-[78vh] object-contain"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
