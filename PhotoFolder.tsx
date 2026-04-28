import { addPropertyControls, ControlType, useIsOnFramerCanvas } from "framer"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

// ─── Lightbox ─────────────────────────────────────────────────────────────────

function Lightbox({ photos, onClose }: { photos: string[], onClose: () => void }) {
    const [selected, setSelected] = useState<string | null>(null)
    const valid = photos.filter(Boolean)

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{
                position: "fixed", inset: 0, zIndex: 9999,
                background: "rgba(0,0,0,0.72)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
            }}
        >
            {/* Close */}
            <button
                onClick={onClose}
                style={{
                    position: "absolute", top: 20, right: 24,
                    background: "rgba(255,255,255,0.12)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "#fff", fontSize: 16, fontWeight: 600,
                    width: 36, height: 36, borderRadius: "50%",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    zIndex: 10,
                }}
            >✕</button>

            <AnimatePresence mode="wait">
                {selected ? (
                    <motion.div
                        key="full"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.2 }}
                        style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}
                    >
                        <img
                            src={selected}
                            style={{
                                maxWidth: "min(85vw, 700px)",
                                maxHeight: "75vh",
                                borderRadius: 16,
                                objectFit: "contain",
                                boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
                            }}
                        />
                        <button
                            onClick={() => setSelected(null)}
                            style={{
                                background: "rgba(255,255,255,0.12)",
                                border: "1px solid rgba(255,255,255,0.2)",
                                color: "#fff", fontSize: 13, fontWeight: 500,
                                padding: "6px 18px", borderRadius: 999,
                                cursor: "pointer",
                            }}
                        >← Retour</button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        onClick={e => e.stopPropagation()}
                        style={{
                            display: "grid",
                            gridTemplateColumns: `repeat(${Math.min(valid.length, 3)}, 1fr)`,
                            gap: 8,
                            width: "min(560px, 88vw)",
                        }}
                    >
                        {valid.map((src, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.04 }}
                                onClick={() => setSelected(src)}
                                style={{
                                    aspectRatio: "1",
                                    borderRadius: 12,
                                    overflow: "hidden",
                                    cursor: "pointer",
                                    background: "rgba(255,255,255,0.08)",
                                    border: "1px solid rgba(255,255,255,0.12)",
                                }}
                            >
                                <img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

// ─── Photo placeholder ────────────────────────────────────────────────────────

function PhotoPlaceholder({ index }: { index: number }) {
    const hues = [210, 250, 190]
    return (
        <div style={{
            width: "100%", height: "100%",
            background: `hsl(${hues[index % 3]}, 20%, 88%)`,
            display: "flex", alignItems: "center", justifyContent: "center",
        }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="rgba(0,0,0,0.2)"/>
                <path d="M3 16l5-5 4 4 3-3 6 6" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
    )
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface Props {
    // Content
    folderTitle: string
    photoCount: string
    // Preview photos
    photo1: string; photo2: string; photo3: string
    // Gallery
    gallery1: string; gallery2: string; gallery3: string
    gallery4: string; gallery5: string; gallery6: string
    gallery7: string; gallery8: string; gallery9: string
    // Stickers
    showSticker1: boolean; sticker1: string
    showSticker2: boolean; sticker2: string
    // Folder appearance
    folderColor: string
    folderFrontOpacity: number
    folderWidth: number
    folderHeight: number
    // Pill
    pillBackground: string
    pillBorderRadius: number
    countColor: string
    // Typography
    titleFont: any
    titleColor: string
    countFont: any
}

export default function PhotoFolder({
    folderTitle = "Italy 2025",
    photoCount = "68 photos",
    photo1 = "", photo2 = "", photo3 = "",
    gallery1 = "", gallery2 = "", gallery3 = "",
    gallery4 = "", gallery5 = "", gallery6 = "",
    gallery7 = "", gallery8 = "", gallery9 = "",
    showSticker1 = true, sticker1 = "🇮🇹",
    showSticker2 = true, sticker2 = "🍋",
    folderColor = "#e8eaf0",
    folderFrontOpacity = 85,
    folderWidth = 240,
    folderHeight = 160,
    pillBackground = "rgba(0,0,0,0.07)",
    pillBorderRadius = 999,
    countColor = "#666666",
    titleFont = {},
    titleColor = "#1a1a1a",
    countFont = {},
}: Props) {
    const isCanvas = useIsOnFramerCanvas()
    const [open, setOpen] = useState(false)

    const galleryPhotos = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8, gallery9]

    // Photo positions dynamiques basées sur folderHeight
    const folderTop = 50
    const photoHeight = 80
    const photoOverlap = 8
    const photoTop = folderTop - photoHeight + photoOverlap

    const previews = [
        { src: photo1, rotate: -10, x: -36, zIndex: 3 },
        { src: photo2, rotate: 7,   x: 36,  zIndex: 4 },
        { src: photo3, rotate: 0,   x: 0,   zIndex: 5 },
    ]

    // Couleur front = folderColor avec opacité variable
    const hex = folderColor.replace("#", "")
    const r = parseInt(hex.slice(0,2),16)
    const g = parseInt(hex.slice(2,4),16)
    const b = parseInt(hex.slice(4,6),16)
    const frontBg = `rgba(${r},${g},${b},${(folderFrontOpacity / 100).toFixed(2)})`

    const totalHeight = folderTop + folderHeight

    return (
        <>
            <AnimatePresence>
                {open && !isCanvas && (
                    <Lightbox photos={galleryPhotos} onClose={() => setOpen(false)} />
                )}
            </AnimatePresence>

            <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 14, userSelect: "none" }}>

                {/* ── Folder */}
                <motion.div
                    onClick={() => !isCanvas && setOpen(true)}
                    whileHover={isCanvas ? {} : { y: -4 }}
                    whileTap={isCanvas ? {} : { scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                    style={{ position: "relative", width: folderWidth, height: totalHeight, cursor: "pointer" }}
                >
                    {/* Preview photos */}
                    {previews.map((p, i) => (
                        <div key={i} style={{
                            position: "absolute",
                            top: photoTop + (i * 2),
                            left: "50%",
                            transform: `translateX(calc(-50% + ${p.x}px)) rotate(${p.rotate}deg)`,
                            width: 96,
                            height: photoHeight,
                            borderRadius: 9,
                            overflow: "hidden",
                            zIndex: p.zIndex,
                            boxShadow: "0 3px 10px rgba(0,0,0,0.12)",
                            border: "2px solid rgba(255,255,255,0.95)",
                        }}>
                            {p.src
                                ? <img src={p.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                : <PhotoPlaceholder index={i} />
                            }
                        </div>
                    ))}

                    {/* Folder back + tab — même couleur, derrière les photos */}
                    <div style={{
                        position: "absolute",
                        bottom: 0, left: 0, right: 0,
                        height: folderHeight,
                        borderRadius: "0 16px 20px 20px",
                        background: folderColor,
                        boxShadow: "0 6px 12px rgba(100,100,180,0.10), 0 2px 4px rgba(100,100,180,0.08)",
                        zIndex: 2,
                    }} />
                    {/* Onglet — même zIndex que le back, forme de dossier */}
                    <div style={{
                        position: "absolute",
                        top: folderTop - 20,
                        left: 0,
                        width: 120,
                        height: 24,
                        borderRadius: "10px 10px 0 0",
                        background: folderColor,
                        zIndex: 2,
                    }} />

                    {/* Photos — zIndex 3-5, devant le back/onglet, derrière le front */}

                    {/* Folder front */}
                    <div style={{
                        position: "absolute",
                        bottom: 0, left: 0, right: 0,
                        height: folderHeight - 12,
                        borderRadius: "0 12px 20px 20px",
                        background: `linear-gradient(170deg, ${frontBg} 0%, ${folderColor}bb 100%)`,
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        border: "1.5px solid rgba(255,255,255,0.85)",
                        boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.95), 0 8px 16px rgba(100,100,180,0.10), 0 3px 6px rgba(100,100,180,0.08)",
                        zIndex: 6,
                    }} />

                    {/* Bottom lines */}
                    <div style={{ position: "absolute", bottom: 22, left: 16, right: 16, height: 1.5, borderRadius: 999, background: "rgba(160,162,180,0.30)", zIndex: 7 }} />
                    <div style={{ position: "absolute", bottom: 13, left: 24, right: 24, height: 1.5, borderRadius: 999, background: "rgba(160,162,180,0.18)", zIndex: 7 }} />

                    {/* Sticker 1 */}
                    {showSticker1 && (
                        <div style={{
                            position: "absolute",
                            bottom: Math.round(folderHeight * 0.28), left: Math.round(folderWidth * 0.15),
                            fontSize: 34, zIndex: 8,
                            filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.15))",
                            lineHeight: 1,
                        }}>{sticker1}</div>
                    )}

                    {/* Sticker 2 */}
                    {showSticker2 && (
                        <div style={{
                            position: "absolute",
                            bottom: Math.round(folderHeight * 0.34), right: Math.round(folderWidth * 0.15),
                            fontSize: 38, zIndex: 8,
                            filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.13))",
                            lineHeight: 1,
                        }}>{sticker2}</div>
                    )}
                </motion.div>

                {/* Title */}
                <div style={{ ...titleFont, color: titleColor, letterSpacing: "-0.02em" }}>
                    {folderTitle}
                </div>

                {/* Count pill */}
                <div style={{
                    ...countFont,
                    color: countColor,
                    background: pillBackground,
                    padding: "5px 14px",
                    borderRadius: pillBorderRadius,
                }}>
                    {photoCount}
                </div>
            </div>
        </>
    )
}

// ─── Property Controls ────────────────────────────────────────────────────────

addPropertyControls(PhotoFolder, {
    // ── Contenu
    folderTitle: { type: ControlType.String, title: "Titre",     defaultValue: "Italy 2025" },
    photoCount:  { type: ControlType.String, title: "Nb photos", defaultValue: "68 photos" },

    // ── Photos preview
    photo1: { type: ControlType.Image, title: "Preview — Gauche" },
    photo2: { type: ControlType.Image, title: "Preview — Droite" },
    photo3: { type: ControlType.Image, title: "Preview — Centre" },

    // ── Galerie
    gallery1: { type: ControlType.Image, title: "Galerie 1" },
    gallery2: { type: ControlType.Image, title: "Galerie 2" },
    gallery3: { type: ControlType.Image, title: "Galerie 3" },
    gallery4: { type: ControlType.Image, title: "Galerie 4" },
    gallery5: { type: ControlType.Image, title: "Galerie 5" },
    gallery6: { type: ControlType.Image, title: "Galerie 6" },
    gallery7: { type: ControlType.Image, title: "Galerie 7" },
    gallery8: { type: ControlType.Image, title: "Galerie 8" },
    gallery9: { type: ControlType.Image, title: "Galerie 9" },

    // ── Stickers
    showSticker1: { type: ControlType.Boolean, title: "Sticker 1 — Afficher", defaultValue: true },
    sticker1:     { type: ControlType.String,  title: "Sticker 1 — Emoji",    defaultValue: "🇮🇹", hidden: (p) => !p.showSticker1 },
    showSticker2: { type: ControlType.Boolean, title: "Sticker 2 — Afficher", defaultValue: true },
    sticker2:     { type: ControlType.String,  title: "Sticker 2 — Emoji",    defaultValue: "🍋",  hidden: (p) => !p.showSticker2 },

    // ── Dossier
    folderColor:        { type: ControlType.Color,  title: "Dossier — Couleur",        defaultValue: "#e8eaf0" },
    folderFrontOpacity: { type: ControlType.Number, title: "Dossier — Opacité avant",  min: 20, max: 100, step: 5, defaultValue: 85 },
    folderWidth:        { type: ControlType.Number, title: "Dossier — Largeur",        min: 160, max: 480, step: 4, defaultValue: 240 },
    folderHeight:       { type: ControlType.Number, title: "Dossier — Hauteur",        min: 100, max: 320, step: 4, defaultValue: 160 },

    // ── Pill
    pillBackground:   { type: ControlType.Color,  title: "Pill — Fond",          defaultValue: "rgba(0,0,0,0.07)" },
    pillBorderRadius: { type: ControlType.Number, title: "Pill — Arrondi",       min: 0, max: 999, step: 2, defaultValue: 999 },
    countColor:       { type: ControlType.Color,  title: "Pill — Couleur texte", defaultValue: "#666666" },

    // ── Typo
    titleFont:  { type: ControlType.Font,  title: "Titre — Font",   controls: "extended" },
    titleColor: { type: ControlType.Color, title: "Titre — Couleur",defaultValue: "#1a1a1a" },
    countFont:  { type: ControlType.Font,  title: "Count — Font",   controls: "basic" },
})
