'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'

export function ProjectGallery({
  images,
  title,
}: {
  images: readonly string[]
  title: string
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [direction, setDirection] = useState(0)
  const activeImage = activeIndex === null ? null : images[activeIndex]
  const visibleIndex = activeIndex ?? 0

  const openImage = useCallback((index: number) => {
    setDirection(0)
    setActiveIndex(index)
  }, [])

  const close = useCallback(() => setActiveIndex(null), [])

  const showPrevious = useCallback(() => {
    setDirection(-1)
    setActiveIndex((current) => {
      if (current === null) return current
      return current === 0 ? images.length - 1 : current - 1
    })
  }, [images.length])

  const showNext = useCallback(() => {
    setDirection(1)
    setActiveIndex((current) => {
      if (current === null) return current
      return current === images.length - 1 ? 0 : current + 1
    })
  }, [images.length])

  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, close, showNext, showPrevious])

  return (
    <>
      <div className="mt-7 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
        <GalleryButton
          image={images[0]}
          title={title}
          index={0}
          className="min-h-64 sm:min-h-72"
          onOpen={openImage}
        />
        <div className="grid gap-4">
          {images.slice(1, 4).map((image, index) => (
            <GalleryButton
              key={image}
              image={image}
              title={title}
              index={index + 1}
              className="min-h-32"
              onOpen={openImage}
            />
          ))}
        </div>
      </div>

      {activeImage &&
        typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            <ImageLightbox
              activeImage={activeImage}
              close={close}
              direction={direction}
              images={images}
              setActiveIndex={setActiveIndex}
              setDirection={setDirection}
              showNext={showNext}
              showPrevious={showPrevious}
              title={title}
              visibleIndex={visibleIndex}
            />
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}

function ImageLightbox({
  activeImage,
  close,
  direction,
  images,
  setActiveIndex,
  setDirection,
  showNext,
  showPrevious,
  title,
  visibleIndex,
}: {
  activeImage: string
  close: () => void
  direction: number
  images: readonly string[]
  setActiveIndex: (index: number) => void
  setDirection: (direction: number) => void
  showNext: () => void
  showPrevious: () => void
  title: string
  visibleIndex: number
}) {
  return (
    <motion.div
      className="lightbox-overlay bg-slate-950/92 px-3 py-3 backdrop-blur-sm sm:px-5 sm:py-5"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image viewer`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      onClick={close}
    >
      <motion.div
        className="mx-auto flex h-full max-w-7xl flex-col gap-3"
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-md">
          <div className="min-w-0">
            <p className="truncate">{title}</p>
            <p className="text-xs font-medium text-slate-300">
              Smooth viewer - {visibleIndex + 1} of {images.length}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={close}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-4 py-2 font-bold text-slate-950 shadow-sm transition hover:bg-teal-100"
          >
            Close <X size={18} />
          </button>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden rounded-md border border-white/10 bg-slate-950 shadow-2xl shadow-black/40">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeImage}
              custom={direction}
              className="absolute inset-0 flex items-center justify-center p-2 sm:p-4"
              variants={{
                enter: (slideDirection: number) => ({
                  opacity: 0,
                  x: slideDirection >= 0 ? 64 : -64,
                  scale: 0.985,
                }),
                center: {
                  opacity: 1,
                  x: 0,
                  scale: 1,
                },
                exit: (slideDirection: number) => ({
                  opacity: 0,
                  x: slideDirection >= 0 ? -64 : 64,
                  scale: 0.985,
                }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={activeImage}
                alt={`${title} screenshot ${visibleIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
                unoptimized
              />
            </motion.div>
          </AnimatePresence>

          <ArrowButton label="Previous image" side="left" onClick={showPrevious}>
            <ChevronLeft size={28} />
          </ArrowButton>

          <ArrowButton label="Next image" side="right" onClick={showNext}>
            <ChevronRight size={28} />
          </ArrowButton>
        </div>

        <div className="mx-auto flex max-w-full gap-3 overflow-x-auto rounded-md border border-white/10 bg-white/10 p-2 shadow-lg backdrop-blur-md">
          {images.map((image, index) => (
            <motion.button
              key={image}
              type="button"
              aria-label={`Show image ${index + 1}`}
              onClick={() => {
                setDirection(index > visibleIndex ? 1 : -1)
                setActiveIndex(index)
              }}
              className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-md border transition ${
                index === visibleIndex
                  ? 'border-teal-300 opacity-100 ring-2 ring-teal-300/30'
                  : 'border-white/10 opacity-60 hover:opacity-100'
              }`}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              <Image src={image} alt="" fill sizes="112px" className="object-cover" />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

function ArrowButton({
  label,
  side,
  onClick,
  children,
}: {
  label: string
  side: 'left' | 'right'
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white shadow-lg backdrop-blur transition hover:bg-white/20 ${
        side === 'left' ? 'left-3 sm:left-4' : 'right-3 sm:right-4'
      }`}
      initial={{ opacity: 0, scale: 0.82, x: side === 'left' ? -12 : 12 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      {children}
    </motion.button>
  )
}

function GalleryButton({
  image,
  title,
  index,
  className,
  onOpen,
}: {
  image: string
  title: string
  index: number
  className: string
  onOpen: (index: number) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={`group relative overflow-hidden rounded-md border border-slate-200 bg-slate-950 text-left dark:border-slate-700 ${className}`}
    >
      <Image
        src={image}
        alt={`${title} screenshot ${index + 1}`}
        fill
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-90"
      />
      <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-md bg-slate-950/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
        <Expand size={18} />
      </span>
    </button>
  )
}
