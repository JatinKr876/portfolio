import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ImagePlus,
  Trash2,
  Calendar,
  Folder,
  FolderPlus,
  ArrowLeft,
} from "lucide-react";
import { PUBLIC_EVENT_PHOTOS } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

const STORAGE_KEY = "jatin_event_gallery_folders";

export default function EventGallery({ activeTheme }) {
  const primary = activeTheme?.primary || "#FF8A24";
  const secondary = activeTheme?.secondary || "#D6A64F";

  const [localPhotos, setLocalPhotos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [folderInput, setFolderInput] = useState("");
  const [openFolder, setOpenFolder] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(localPhotos));
    } catch {
      // Ignore storage quota errors
    }
  }, [localPhotos]);

  const allPhotos = [...PUBLIC_EVENT_PHOTOS, ...localPhotos];

  // Group photos into folders by event folder name
  const folderMap = allPhotos.reduce((acc, photo) => {
    const folderName = photo.folder || "General Events";
    if (!acc[folderName]) acc[folderName] = [];
    acc[folderName].push(photo);
    return acc;
  }, {});

  const folderNames = Object.keys(folderMap);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const targetFolder =
      openFolder || folderInput.trim() || "General Events";

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        setLocalPhotos((prev) => [
          {
            id: Date.now() + Math.random(),
            src: reader.result,
            folder: targetFolder,
            title: file.name.replace(/\.[^/.]+$/, ""),
            date: new Date().toLocaleDateString(),
            isLocal: true,
          },
          ...prev,
        ]);
      };
      reader.readAsDataURL(file);
    });

    if (!openFolder) {
      setFolderInput("");
      setOpenFolder(targetFolder);
    }
    e.target.value = "";
  };

  const handleRemovePhoto = (id) => {
    setLocalPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleRemoveFolder = (folderName, e) => {
    e.stopPropagation();
    setLocalPhotos((prev) => prev.filter((p) => p.folder !== folderName));
    if (openFolder === folderName) setOpenFolder(null);
  };

  const activeFolderPhotos = openFolder ? folderMap[openFolder] || [] : [];

  return (
    <section className="relative py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
      >
        <div>
          <AnimatedHeading
            eyebrow="MOMENTS & EVENTS"
            title="EVENT GALLERY."
            accentColor={primary}
            secondaryColor={secondary}
          />
          <p className="text-sm text-[#A1A1AA] mt-2 max-w-xl">
            Organize and save event photos into folders by event name.
          </p>
        </div>

        {/* Folder + Upload Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {!openFolder && (
            <input
              type="text"
              value={folderInput}
              onChange={(e) => setFolderInput(e.target.value)}
              placeholder="Event folder name (e.g. SIH 2025)"
              className="px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 focus:border-[#FF8A24] focus:outline-none text-xs text-white placeholder:text-white/30"
            />
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            className="hidden"
          />
          <button
            data-magnetic
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[#080808] font-display font-bold text-xs tracking-[0.14em] uppercase hover:scale-105 transition-transform"
            style={{
              background: `linear-gradient(90deg, ${primary}, ${secondary})`,
              boxShadow: `0 0 20px ${primary}44`,
            }}
          >
            {openFolder ? <ImagePlus size={15} /> : <FolderPlus size={15} />}
            {openFolder ? `ADD TO "${openFolder}"` : "SAVE TO EVENT FOLDER"}
          </button>
        </div>
      </motion.div>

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

      {/* Empty State */}
      {allPhotos.length === 0 ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="cursor-pointer rounded-2xl border border-dashed border-white/15 hover:border-white/35 glass-panel p-12 text-center transition-colors"
        >
          <FolderPlus
            size={38}
            style={{ color: primary }}
            className="mx-auto mb-3 opacity-85"
          />
          <p className="text-sm font-medium text-white">
            No event folders created yet
          </p>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Enter an event folder name above and upload photos to organize them
            into folders.
          </p>
        </div>
      ) : !openFolder ? (
        /* Folder Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {folderNames.map((name) => {
            const folderPhotos = folderMap[name];
            const cover = folderPhotos[0];
            return (
              <motion.div
                key={name}
                onClick={() => setOpenFolder(name)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -4 }}
                className="cursor-pointer group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-white/30 transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#111111] relative">
                  <img
                    src={cover.src}
                    alt={name}
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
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

                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">
                      {name}
                    </p>
                    <p className="text-[11px] text-[#A1A1AA] mt-0.5">
                      Click to open folder
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleRemoveFolder(name, e)}
                    aria-label={`Remove folder ${name}`}
                    className="p-2 rounded-lg text-[#A1A1AA] hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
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
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-white/30 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#111111]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {photo.title}
                  </p>
                  <p className="text-[11px] text-[#A1A1AA] flex items-center gap-1 mt-0.5">
                    <Calendar size={11} />
                    {photo.date}
                  </p>
                </div>
                {photo.isLocal && (
                  <button
                    onClick={() => handleRemovePhoto(photo.id)}
                    aria-label="Remove photo"
                    className="p-2 rounded-lg text-[#A1A1AA] hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
