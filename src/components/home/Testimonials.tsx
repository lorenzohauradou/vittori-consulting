'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useOptin } from '@/contexts/OptinContext'
import { TrendingUp, Eye } from 'lucide-react'
import VideoIframeLazy from '@/components/ui/video-iframe-lazy'

export default function Testimonials() {
    const { openModal, checkAuth } = useOptin()
    const [currentReviewIndex, setCurrentReviewIndex] = useState(0)
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
    const [isMuted, setIsMuted] = useState(true)
    const [showAudioButton, setShowAudioButton] = useState(true)
    const videoRef = React.useRef<HTMLVideoElement>(null)
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null)

    React.useEffect(() => {
        if (videoRef.current) {
            videoRef.current.setAttribute('playsinline', 'true')
            videoRef.current.setAttribute('webkit-playsinline', 'true')
        }

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
        }
    }, [])

    const toggleMute = () => {
        const newMutedState = !isMuted
        setIsMuted(newMutedState)
        setShowAudioButton(true)

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }

        if (!newMutedState) {
            timeoutRef.current = setTimeout(() => {
                setShowAudioButton(false)
            }, 2000)
        }
    }

    const videoTestimonials = [
        {
            id: 1,
            title: 'St Peter Photo',
            result: '+16 servizi fotografici raggiunti in soli 30 giorni',
            icon: 'trending',
            src: 'https://iframe.mediadelivery.net/embed/510109/7a315d76-854f-4b1d-8b5c-430722150141?loop=false&muted=false&preload=false&responsive=true',
            isIframe: true,
            aspectRatio: '16/9',
            description: 'Testimonianza di St Peter Photo'
        },
        {
            id: 2,
            title: 'Gelotti Gelateria',
            result: '+100 clienti che tramite video sono passati in gelateria',
            icon: 'trending',
            src: 'https://iframe.mediadelivery.net/embed/510109/d1a41484-02fd-47a0-92c1-bb1c50ba2fd7?loop=false&muted=false&preload=false&responsive=true',
            isIframe: true,
            aspectRatio: '16/9',
            description: 'Testimonianza Gelotti - +100 clienti grazie ai video'
        },
        {
            id: 3,
            title: 'Luigi Valentino Berra - Neurochirurgo',
            result: '50% di pazienti in più in 30 giorni',
            icon: 'trending',
            src: 'https://iframe.mediadelivery.net/embed/510109/a89d164b-768a-4b20-87ec-b58881c54792?loop=false&muted=false&preload=false&responsive=true',
            isIframe: true,
            aspectRatio: '16/9',
            description: 'Testimonianza Luigi Valentino Berra - Neurochirurgo'
        },
        {
            id: 4,
            title: 'Dott.ssa Linda Rastrelli - Podologa',
            result: '+20 visite prese in 27 giorni',
            icon: 'trending',
            src: 'https://iframe.mediadelivery.net/embed/510109/2c24d52b-0d93-4449-bea4-8e1978ef59f3?loop=false&muted=false&preload=false&responsive=true',
            isIframe: true,
            aspectRatio: '9/16',
            description: 'Testimonianza Dott.ssa Linda Rastrelli - Podologa'
        },
        {
            id: 5,
            title: "Alberto's Pizza - Testimonianza",
            result: '3 milioni di visualizzazioni negli ultimi 30 giorni',
            icon: 'eye',
            src: 'https://iframe.mediadelivery.net/embed/510109/cc26ce9d-560f-448e-a3ed-4f7eb1995b7e?autoplay=false&loop=true&muted=false&preload=false&responsive=true',
            isIframe: true,
            aspectRatio: '9/16',
            description: 'Testimonianza di Daniele - Alberto\'s Pizza'
        },
        {
            id: 6,
            title: 'Case in Rete - Testimonianza',
            result: '828.000€ di incarichi immobiliari acquisiti in soli 6 mesi',
            icon: 'trending',
            src: 'https://iframe.mediadelivery.net/embed/510109/fbbbb722-f639-42eb-8d21-9cf8b3359bbd?loop=false&muted=false&preload=false&responsive=true',
            isIframe: true,
            aspectRatio: '9/16',
            description: 'Testimonianza Case in Rete - 828.000€ di incarichi immobiliari acquisiti in soli 6 mesi'
        }
    ]

    const handleVideoChange = (index: number) => {
        setCurrentVideoIndex(index)
        setIsMuted(true)
        setShowAudioButton(true)
    }

    const nextVideo = () => {
        handleVideoChange((currentVideoIndex + 1) % videoTestimonials.length)
    }

    const prevVideo = () => {
        handleVideoChange((currentVideoIndex - 1 + videoTestimonials.length) % videoTestimonials.length)
    }

    const getVideoContainerClasses = (aspectRatio: string) => {
        const baseClasses = "relative mx-auto rounded-2xl overflow-hidden bg-white flex justify-center"
        const sizeClasses = aspectRatio === '16/9'
            ? 'w-full max-w-5xl h-[380px] sm:h-[450px] md:h-[520px] lg:h-[590px]'
            : 'w-[300px] sm:w-[350px] md:w-[400px] h-[500px] sm:h-[550px] md:h-[600px]'
        return `${baseClasses} ${sizeClasses}`
    }

    const currentVideo = videoTestimonials[currentVideoIndex]

    const reviews = [
        {
            name: 'Alessia Giovannoni',
            role: 'Nutrizionista',
            result: '+2.438€ in organico nei primi 10 giorni di collaborazione',
            text: '"Comunque ragazzi volevo farvi i miei complimenti perché siete molto scrupolosi, precisi ed organizzati. Mi sento proprio al sicuro ad essermi affidata a voi! Grazie♥️ "',
            photo: 'https://vittoriconsulting.b-cdn.net/trusted/alessia.webp'
        },
        {
            name: 'Luigi Ferro',
            role: 'Azienda farmaceutica',
            result: '+24% in più di vendite ottimizzando KPI lato commerciale',
            text: '"Ciao Valerio. Grazie per il lavoro svolto e per avermi aiutato a riordinare e analizzare i dati condivisi. Mi è stato molto utile come base per organizzare la pianificazione a cui sto lavorando."',
            photo: 'https://vittoriconsulting.b-cdn.net/trusted/luigiferro.webp'
        },
        {
            name: 'Daniele',
            role: 'Alberto\'s Pizza',
            result: '3 milioni di visualizzazioni negli ultimi 30 giorni',
            text: '"Ho notato un grande cambiamento, in positivo, da quando lavoro con il team di Valerio. Sono rimasto veramente contento e soddisfatto dei risultati ottenuti, i ragazzi sono molto professionali e in gamba, pronti a risolvere qualsiasi problema che si presenta."',
            photo: 'https://vittoriconsulting.b-cdn.net/partners/albertos-pizza.webp'
        },
        {
            name: 'Desert Miraje',
            role: 'Coach di crescita per donne',
            result: 'Struttura lancio e incremento di contatti per i suoi percorsi',
            text: '"Con Valerio e il suo team mi sono trovata veramente bene, mi hanno capito e mi hanno aiutato a fare il mio primo lancio online, stra consigliati per altri professionisti che si vogliono affacciare sul digitale!"',
            photo: 'https://vittoriconsulting.b-cdn.net/trusted/miraje.webp'
        },
        {
            name: 'Jacqueline Valdivia',
            role: 'Passito Spa Centro Estetico',
            result: '+20 nuovi clienti in solo 28 giorni per estetica avanzata',
            text: '"Con Vittori Consulting mi sono trovata e mi sto trovando molto bene, sono molto disponibili e fin da subito mi hanno fatto correre a differenza di altre agenzie di marketing, stiamo raggiungendo risultati veramente incredibili che in 6 anni di attività non avevo mai raggiunto. Mi stanno arrivando nuovi clienti per l\'estetica avanzata ogni mese. Li consiglierei assolutamente a tutti!"',
            photo: 'https://vittoriconsulting.b-cdn.net/trusted/jacqueline.webp'
        },
        {
            name: 'Ramona',
            role: 'Ramona Beauty',
            result: '5.000€ di Trattamenti Corpo venduti in 30 giorni',
            text: '"Sono davvero soddisfatta dei risultati. In un solo mese ho venduto trattamenti per 5.000€ grazie alle strategie del team. Finalmente riesco a far conoscere i miei servizi alle persone giuste."',
            photo: 'https://vittoriconsulting.b-cdn.net/trusted/ramona.jpg'
        },
        {
            name: 'Dr. Marco Bianchi',
            role: 'Dental Clinic',
            result: '26.800€ di Cure Dentali vendute in 30 giorni',
            text: '"Collaborare con Valerio e il suo team è stata la scelta migliore per la mia clinica. In 30 giorni abbiamo generato oltre 26.000€ di fatturato con pazienti realmente interessati. Professionalità e risultati concreti."',
            photo: 'https://vittoriconsulting.b-cdn.net/trusted/dental.jpg'
        },
        {
            name: 'Alessandro',
            role: 'Machete Barber',
            result: '10 Nuovi Franchising aperti in un anno',
            text: '"Grazie al supporto di Vittori Consulting siamo passati da una singola barberia a un network di 10 franchising in solo un anno. Hanno creato una strategia vincente che ci ha permesso di crescere in modo sostenibile."',
            photo: 'https://vittoriconsulting.b-cdn.net/trusted/machete.jpg'
        }
    ]

    const nextReview = () => {
        setCurrentReviewIndex((prev) => (prev + 1) % reviews.length)
    }

    const prevReview = () => {
        setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
    }

    const currentReview = reviews[currentReviewIndex]

    return (
        <section className="relative overflow-hidden bg-[#2e54a1] lg:bg-white py-24 lg:py-32" id="testimonials">

            <div className="lg:hidden absolute inset-0">
                <div className="absolute top-20 right-20 w-32 h-32 bg-blue-100/20 rounded-full opacity-60 animate-pulse"></div>
                <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-200/25 rounded-full opacity-50 animate-pulse delay-1000"></div>
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-linear-to-r from-blue-100/15 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-linear-to-l from-blue-200/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-blue-300/40 rounded-full opacity-70 animate-bounce delay-500"></div>
                <div className="absolute bottom-1/3 left-1/3 w-6 h-6 bg-blue-400/30 rounded-full opacity-60 animate-bounce delay-1500"></div>
                <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-blue-200/50 rounded-full opacity-50 animate-bounce delay-2000"></div>
            </div>

            <div className="hidden lg:block absolute inset-0">
                <div className="absolute inset-y-0 left-0 w-4/2 md:w-3/5 bg-linear-to-br from-[#2e54a1] via-[#3d63b8] to-[#4f75c7] transform -skew-x-12 origin-top-left"></div>
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-white/10"></div>
                <div className="absolute top-20 right-20 w-20 h-20 bg-linear-to-br from-blue-100/30 to-blue-200/20 rounded-full opacity-60 animate-pulse"></div>
                <div className="absolute bottom-20 right-32 w-16 h-16 bg-linear-to-br from-blue-200/25 to-indigo-200/15 rounded-full opacity-50 animate-pulse delay-1000"></div>
                <div className="absolute top-1/4 right-0 w-80 h-80 bg-linear-to-l from-blue-100/15 via-blue-50/10 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-linear-to-tl from-indigo-100/10 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute inset-0 bg-grid-pattern opacity-3"></div>
                <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-linear-to-br from-blue-400/60 to-blue-500/40 rounded-full opacity-70 animate-bounce delay-500"></div>
                <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-linear-to-br from-indigo-400/50 to-purple-400/30 rounded-full opacity-60 animate-bounce delay-1500"></div>
                <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-linear-to-br from-blue-300/40 to-cyan-300/20 rounded-full opacity-50 animate-bounce delay-2000"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="text-left mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 lg:mb-8 drop-shadow-lg">
                        No, non ce la cantiamo<br />e ce la suoniamo<br className='lg:hidden' /> da soli
                    </h2>
                    <div className="relative inline-block mb-6 lg:mb-8">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-blue-100 mb-4 drop-shadow-lg">
                            Parlano i Fatti:
                        </h3>
                        <div className="absolute -bottom-1 left-0 right-0 h-1 bg-linear-to-r from-blue-100 to-blue-200 rounded-full shadow-lg"></div>
                    </div>
                    <p className="text-lg sm:text-xl lg:text-2xl text-white max-w-4xl leading-relaxed drop-shadow-md">
                        Già <span className="font-bold text-blue-100 bg-blue-900/30 px-2 py-1 rounded-lg">+189 attività</span> hanno fatto il salto di qualità
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="text-left mb-16"
                >
                    <p className="text-base sm:text-lg lg:text-xl text-white/95 mb-8 drop-shadow-md max-w-3xl">
                        Guarda le video testimonianze qui sotto oppure le recensioni<br className='hidden md:block' /> di chi ci ha già scelto:
                    </p>
                </motion.div>

                <div className="hidden lg:block absolute top-0 right-12 xl:right-20 z-20 max-w-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="space-y-4 relative"
                    >
                        <motion.div
                            key={currentReviewIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative w-16 h-16 flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full bg-linear-to-tr from-[#2e54a1] via-[#4f75c7] to-[#2e54a1] p-0.75">
                                        <div className="w-full h-full rounded-full bg-white p-0.75">
                                            <div className="w-full h-full rounded-full overflow-hidden">
                                                <Image
                                                    src={currentReview.photo}
                                                    alt={`${currentReview.name} - ${currentReview.role}`}
                                                    width={80}
                                                    height={80}
                                                    className="w-full h-full object-cover"
                                                    priority
                                                    aria-label={`Foto di ${currentReview.name} - ${currentReview.role} - cliente soddisfatto Vittori Consulting`}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h5 className="font-bold text-gray-900 text-lg">{currentReview.name}</h5>
                                    <p className="text-sm text-gray-600">{currentReview.role}</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all relative">
                                <div className="absolute -top-2 left-6">
                                    <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                                    </svg>
                                </div>

                                <div className="mb-3 pt-4">
                                    <div className="inline-block bg-linear-to-r from-[#2e54a1] to-[#4f75c7] text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md">
                                        {currentReview.result}
                                    </div>
                                </div>

                                <blockquote className="text-gray-700 leading-relaxed text-base italic">
                                    {currentReview.text}
                                </blockquote>
                            </div>
                        </motion.div>

                        <div className="flex items-center justify-end gap-3 pt-4">
                            <button
                                onClick={prevReview}
                                className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-[#2e54a1] hover:bg-[#2e54a1] hover:text-white text-gray-600 transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-md"
                                aria-label="Recensione precedente"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={nextReview}
                                className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-[#2e54a1] hover:bg-[#2e54a1] hover:text-white text-gray-600 transition-all duration-300 flex items-center justify-center shadow-sm hover:shadow-md"
                                aria-label="Prossima recensione"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="mb-16"
                >
                    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 lg:p-8 border border-white/50 shadow-2xl">
                        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
                            <div className="flex-1 px-2 text-center sm:text-left">
                                <h4 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-[#2e54a1] mb-2">
                                    {currentVideo.title}
                                </h4>
                                <div className="inline-flex items-center gap-2 bg-linear-to-r from-[#2e54a1] to-[#4f75c7] text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md">
                                    {currentVideo.icon === 'trending' ? (
                                        <TrendingUp className="w-4 h-4" />
                                    ) : (
                                        <Eye className="w-4 h-4" />
                                    )}
                                    <span>{currentVideo.result}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={prevVideo}
                                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#2e54a1] hover:bg-[#1e3a70] text-white transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg"
                                    aria-label="Video precedente"
                                >
                                    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <span className="text-base sm:text-lg lg:text-xl text-[#2e54a1] font-bold px-3 sm:px-4">
                                    {currentVideoIndex + 1}/{videoTestimonials.length}
                                </span>
                                <button
                                    onClick={nextVideo}
                                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#2e54a1] hover:bg-[#1e3a70] text-white transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg"
                                    aria-label="Video successivo"
                                >
                                    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <motion.div
                            key={currentVideoIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className={getVideoContainerClasses(currentVideo.aspectRatio)}
                        >
                            {currentVideo.isIframe ? (
                                <VideoIframeLazy
                                    src={currentVideo.src}
                                    title={currentVideo.title}
                                    aspectRatio={currentVideo.aspectRatio as '16/9' | '9/16'}
                                />
                            ) : (
                                <>
                                    <video
                                        ref={videoRef}
                                        className="w-full h-full object-cover cursor-pointer rounded-2xl bg-black"
                                        autoPlay
                                        loop
                                        muted={isMuted}
                                        playsInline
                                        webkit-playsinline="true"
                                        onClick={toggleMute}
                                        aria-label={currentVideo.description}
                                    >
                                        <source src={currentVideo.src} type="video/mp4" />
                                        <track kind="captions" />
                                    </video>

                                    {showAudioButton && (
                                        <motion.button
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ duration: 0.3 }}
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                toggleMute()
                                            }}
                                            className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all z-20 shadow-lg"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            aria-label={isMuted ? "Attiva audio" : "Disattiva audio"}
                                        >
                                            {isMuted ? (
                                                <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                                                </svg>
                                            ) : (
                                                <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                                                </svg>
                                            )}
                                        </motion.button>
                                    )}
                                </>
                            )}
                        </motion.div>

                        <div className="flex justify-center mt-8 gap-4">
                            {videoTestimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleVideoChange(index)}
                                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full transition-all duration-300 ${index === currentVideoIndex
                                        ? 'bg-[#2e54a1] scale-125 shadow-md'
                                        : 'bg-gray-300 hover:bg-gray-400'
                                        }`}
                                    aria-label={`Vai al video ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                <div className="lg:hidden mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        {reviews.map((review, index) => (
                            <div key={review.name} className="space-y-4">
                                <div className={`flex items-center gap-3 ${index > 0 ? 'mt-8' : ''}`}>
                                    <div className="relative w-16 h-16 flex items-center justify-center">
                                        <div className="absolute inset-0 rounded-full bg-linear-to-tr from-[#2e54a1] via-[#4f75c7] to-[#2e54a1] p-0.75">
                                            <div className="w-full h-full rounded-full bg-white p-0.5">
                                                <div className="w-full h-full rounded-full overflow-hidden">
                                                    <Image
                                                        src={review.photo}
                                                        alt={`${review.name} - ${review.role}`}
                                                        width={80}
                                                        height={80}
                                                        className="w-full h-full object-cover"
                                                        aria-label={`Foto di ${review.name} - ${review.role} - cliente soddisfatto Vittori Consulting`}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-white text-lg drop-shadow-lg">{review.name}</h5>
                                        <p className="text-sm text-blue-200 drop-shadow-md">{review.role}</p>
                                    </div>
                                </div>

                                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all relative">
                                    <div className="absolute -top-2 left-6">
                                        <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                                        </svg>
                                    </div>

                                    <div className="mb-3 pt-4">
                                        <div className="inline-block bg-linear-to-r from-[#2e54a1] to-[#4f75c7] text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md">
                                            {review.result}
                                        </div>
                                    </div>

                                    <blockquote className="text-gray-700 leading-relaxed text-base italic">
                                        {review.text}
                                    </blockquote>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="text-center"
                >
                    <div className="relative bg-linear-to-br from-white to-blue-50/80 rounded-3xl p-8 lg:p-12 border border-[#2e54a1]/10 shadow-2xl overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-[#2e54a1]/10 to-transparent rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-linear-to-tr from-[#3d6bc9]/10 to-transparent rounded-full blur-2xl" />

                        <div className="relative z-10">
                            <motion.h4
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                                viewport={{ once: true }}
                                className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-[#2e54a1]"
                            >
                                Vuoi vedere altre testimonianze?
                            </motion.h4>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                viewport={{ once: true }}
                                className="text-lg sm:text-xl mb-8 text-gray-600 max-w-2xl mx-auto leading-relaxed"
                            >
                                Scopri cosa dicono di noi i clienti che hanno già fatto il salto di qualità
                            </motion.p>

                            <motion.button
                                onClick={async () => {
                                    const isAuth = await checkAuth()
                                    if (isAuth) {
                                        window.location.href = '/video-letter'
                                    } else {
                                        openModal('video-letter')
                                    }
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.8 }}
                                viewport={{ once: true }}
                                whileHover={{
                                    scale: 1.03,
                                    boxShadow: "0 20px 40px rgba(46, 84, 161, 0.25)"
                                }}
                                whileTap={{ scale: 0.97 }}
                                className="relative inline-flex items-center justify-center px-8 lg:px-10 py-4 lg:py-5 text-lg lg:text-xl font-bold text-white bg-linear-to-r from-[#2e54a1] to-[#3d6bc9] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden border border-[#2e54a1]/20"
                            >
                                <motion.div
                                    className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent"
                                    animate={{
                                        x: ['-100%', '100%']
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        repeatDelay: 4
                                    }}
                                />
                                <span className="relative z-10">GUARDA LE RECENSIONI</span>
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
