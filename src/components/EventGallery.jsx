import React, { useState } from "react";
import { motion } from "framer-motion";
import { Folder, ArrowLeft, X } from "lucide-react";
import { PUBLIC_EVENT_PHOTOS } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

export default function EventGallery({ activeTheme }) {
  const primary = activeTheme?.primary || "#FF8A24";
  const secondary = activeTheme?.secondary || "#D6A64F";

  const [openFolder, setOpenFolder] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  // Group public photos into folders by event name
  const folderMap = PUBLIC_EVENT_PHOTOS.reduce((acc, photo) => {
    const folderName = photo.folder || "Events";
    if (!acc[folderName]) acc[folderName] = [];
    acc[folderName].push(photo);
    return acc;
  }, {});

  const folderNames = Object.keys(folderMap);
  const activeFolderPhotos = openFolder ? folderMap[openFolder] || [] : [];

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="mb-10">
        <AnimatedHeading
          eyebrow="MOMENTS & EVENTS"
          title="EVENT GALLERY."
          accentColor={primary}
          secondaryColor={secondary}
        />
        <p className="text-sm text-[#A1A1AA] mt-2 max-w-xl">
          Highlights and memories from hackathons, meetups, and tech events
          I&apos;ve participated in.
        </p>
      </div>

      {/* Breadcrumb when inside a folder */}
      {openFolder && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <button
            onClick={() => setOpenFolder(null)}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft size={15} style={{ color: primary }} />
            BACK TO EVENT FOLDERS
          </button>
          <span
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase"
            style={{ color: primary }}
          >
            <Folder size={14} />
            {openFolder} ({activeFolderPhotos.length})
          </span>
        </div>
      )}

      {!openFolder ? (
        /* Read-Only Event Folders Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {folderNames.map((name) => {
            const folderPhotos = folderMap[name];
            const cover = folderPhotos[0];
            return (
              <motion.div
                key={name}
                onClick={() => setOpenFolder(name)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                whileHover={{ y: -4 }}
                className="cursor-pointer group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-white/30 transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#111111] relative">
                  <img
                    src={cover.src}
                    alt={name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                  <span
                    className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase glass-panel"
                    style={{ color: primary, borderColor: `${primary}44` }}
                  >
                    <Folder size={12} />
                    {folderPhotos.length}{" "}
                    {folderPhotos.length === 1 ? "Photo" : "Photos"}
                  </span>
                </div>

                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-white">{name}</p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">
                      Click to view event photos
                    </p>
                  </div>
                  <span
                    className="text-xs font-semibold tracking-wider uppercase"
                    style={{ color: primary }}
                  >
                    OPEN →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Photos inside selected folder */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeFolderPhotos.map((photo) => (
            <motion.div
              key={photo.id}
              onClick={() => setLightboxPhoto(photo)}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -4 }}
              className="cursor-pointer group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-white/30 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#111111]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-white truncate">
                  {photo.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close photo"
            className="fixed top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={20} />
          </button>
          <img
            src={lightboxPhoto.src}
            alt={lightboxPhoto.title}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
