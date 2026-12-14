'use client'

import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import IPhoneCanvas from '@/components/ui/iphone-canvas'
import { useOptin } from '@/contexts/OptinContext'


interface TeamMember {
    name: string
    role: string
    quote: string
    photo: string
    position: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    delay: number
}

function teamPhotoStyle(memberName: string): React.CSSProperties | undefined {
    if (memberName === 'Gioele') return { objectPosition: 'center 70%', transform: 'scale(1.25)' }
    if (memberName === 'Lorenzo') return { objectPosition: 'center 70%' }
    if (memberName === 'Edoardo') return { objectPosition: 'center 10%' }
    if (memberName === 'Patrizia') return { objectPosition: 'center 15%' }
    if (memberName === 'Francesco') return { objectPosition: 'center 70%', transform: 'scale(1.10)' }
    if (memberName === 'Cristina') return { objectPosition: 'center 70%', transform: 'scale(1.10)' }
    if (memberName === 'Camilla') return { objectPosition: 'center 70%', transform: 'scale(1.10)' }
    if (memberName === 'Alessia') return { objectPosition: 'center 20%' }
    if (memberName === 'Lara') return { objectPosition: 'center 20%' }
    if (memberName === 'Veronica') {
        return {
            objectPosition: 'center 2%',
            transform: 'translateY(-40%) scale(1.80)',
        }
    }
    if (memberName === 'Tommaso') {
        return {
            objectPosition: 'center 70%', transform: 'scale(1.25)',
        }
    }
    return undefined
}

function teamPhotoClassName(memberName: string) {
    const scale125 = memberName === 'Lorenzo' || memberName === 'Edoardo'
    return `w-full h-full object-cover ${scale125 ? 'scale-125' : ''}`
}

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { openModal, checkAuth } = useOptin()

    const teamMembers: TeamMember[] = [
        {
            name: 'Valerio Vittori',
            role: 'Founder',
            quote: 'Ogni strategia non è teoria: è progettata per funzionare davvero',
            photo: 'https://vittoriconsulting.b-cdn.net/team/valerio.png',
            position: 'top-right',
            delay: 0
        },
        {
            name: 'Lorenzo',
            role: 'Sviluppatore Web',
            quote: 'Learn slow, fail fast, ship faster',
            photo: 'https://vittoriconsulting.b-cdn.net/team/lorenzo1.png',
            position: 'center',
            delay: 0.2
        },
        {
            name: 'Camilla ',
            role: 'Social Media Manager',
            quote: 'La creatività è un\'arma e lei sa come usarla',
            photo: 'https://vittoriconsulting.b-cdn.net/team/camilla.jpg',
            position: 'top-left',
            delay: 0.4
        },
        {
            name: 'Nicole',
            role: 'Social Media Manager',
            quote: 'Il mio obiettivo è semplice: aumentare il valore del tuo business',
            photo: 'https://vittoriconsulting.b-cdn.net/team/nicole.jpg',
            position: 'bottom-left',
            delay: 0.6
        },
        {
            name: 'Gioele',
            role: 'Media Buyer',
            quote: 'L\'alchimista delle Conversioni',
            photo: 'https://vittoriconsulting.b-cdn.net/team/no-bg-gioele.jpg',
            position: 'bottom-right',
            delay: 0.8
        },
        {
            name: 'Tommaso',
            role: 'Sales',
            quote: 'Il sales che ti elude ogni obiezione',
            photo: 'https://vittoriconsulting.b-cdn.net/team/no-bg-tommi.jpeg',
            position: 'center',
            delay: 1.0
        },
        {
            name: 'Edoardo',
            role: 'Video Maker',
            quote: 'Trasforma le idee in video che parlano da soli',
            photo: 'https://vittoriconsulting.b-cdn.net/team/edo_consulta.jpeg',
            position: 'center',
            delay: 1.2
        },
        {
            name: 'Veronica',
            role: 'Social Creator',
            quote: 'Il mio mestiere è creare contenuti che raccontano la tua storia',
            photo: 'https://vittoriconsulting.b-cdn.net/team/no-bg-veronica.jpeg',
            position: 'center',
            delay: 1.4
        },
        {
            name: 'Patrizia',
            role: 'Setter',
            quote: 'Trasformo la curiosità di oggi nel cliente di domani',
            photo: 'https://vittoriconsulting.b-cdn.net/team/patrizia1.jpg',
            position: 'center',
            delay: 1.6
        },
        {
            name: 'Sonia',
            role: 'Setter',
            quote: 'Il mio obiettivo è semplice: rendere la tua curiosità il primo passo verso una collaborazione di valore',
            photo: 'https://vittoriconsulting.b-cdn.net/team/sonia.jpg',
            position: 'center',
            delay: 1.8
        },
        {
            name: 'Francesco',
            role: 'Project Manager',
            quote: 'Il Direttore d\'Orchestra del Tuo Marketing',
            photo: 'https://vittoriconsulting.b-cdn.net/team/francesco.jpg',
            position: 'bottom-right',
            delay: 2.0
        },
        {
            name: 'Cristina',
            role: 'Setter',
            quote: 'Il punto di contatto tra il tuo business e il cliente soddisfatto',
            photo: 'https://vittoriconsulting.b-cdn.net/team/cristina.jpg',
            position: 'center',
            delay: 2.2
        },
        {
            name: 'Camilla',
            role: 'Social Media Manager',
            quote: 'Spiego il tuo brand giocando con le emozioni',
            photo: 'https://vittoriconsulting.b-cdn.net/team/camilla1.jpg',
            position: 'center',
            delay: 2.4
        },
        {
            name: 'Alessia',
            role: 'Setter',
            quote: 'La mia missione è quella di aiutarti a vendere di più',
            photo: 'https://vittoriconsulting.b-cdn.net/team/alessia.jpg',
            position: 'center',
            delay: 2.6
        },
        {
            name: 'Lara',
            role: 'Social Media Manager',
            quote: 'Le strategie social che lasciano il segno. Meno rumore, più risultati.',
            photo: 'https://vittoriconsulting.b-cdn.net/team/lara.jpeg',
            position: 'center',
            delay: 2.8
        },
    ]

    return (
        <section
            id="about"
            ref={containerRef}
            className="py-32 lg:py-48 relative overflow-hidden bg-[#2e54a1]"
        >
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-96 h-96 bg-linear-to-r from-blue-100/15 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-linear-to-l from-blue-200/20 to-transparent rounded-full blur-2xl"></div>
                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                <div className="absolute top-20 right-20 w-32 h-32 bg-blue-100/20 rounded-full opacity-60"></div>
                <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-200/25 rounded-full opacity-50"></div>
                <div className="absolute top-2/3 left-10 w-16 h-16 border-2 border-blue-200/30 rounded-full opacity-40"></div>
                <div className="absolute bottom-1/4 right-10 w-20 h-20 border border-blue-100/40 rounded-full opacity-30"></div>
            </div>
            <div className="max-w-[95vw] mx-auto px-2 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-6xl font-bold mb-8 text-white">
                        Ma chi siamo?
                    </h2>
                    <p className="text-lg lg:text-xl max-w-4xl mx-auto leading-relaxed text-white">
                        Siamo <span className="font-bold text-blue-200">VittoriConsulting</span> l&apos;unica agenzia di Roma che integra marketing, operativo e commerciale: dalla strategia al branding alla vendita, grazie al <span className="font-bold text-blue-200">METODO VITTORI 360</span> che ha già cambiato il business a oltre <span className="font-bold text-white">180 imprenditori e PMI</span>
                    </p>
                </div>

                <div className="hidden lg:block mb-24 relative overflow-visible">
                    <div className="marquee-track flex gap-6" style={{ width: 'fit-content' }}>
                        {[...teamMembers, ...teamMembers].map((member, idx) => (
                            <TeamCard
                                key={`${member.name}-${idx}`}
                                member={member}
                                index={idx}
                                isMobile={false}
                            />
                        ))}
                    </div>

                </div>

                <div className="lg:hidden mb-24">
                    <div className="overflow-x-auto pb-4 scrollbar-hide">
                        <div className="flex gap-4 min-w-max pl-4 pr-20">
                            {teamMembers.map((member, index) => (
                                <TeamCard
                                    key={member.name}
                                    member={member}
                                    index={index}
                                    isMobile={true}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <div className="relative z-10 flex justify-center lg:justify-start md:pl-16 lg:ml-16 md:ml-10">
                        <IPhoneCanvas
                            videoSrc="https://vz-b2f9626e-b59.b-cdn.net/5d4b16bc-77cd-42b6-9ecf-b2a8b6e31f9e/play_720p.mp4"
                        />
                    </div>
                    <div className="relative z-10">
                        <div className="mb-12">
                            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 leading-tight text-white">
                                Dietro La Strategia:
                                <br />
                                <span className="relative text-blue-200">
                                    Un Team che Fa la Differenza
                                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-linear-to-r from-blue-300 to-blue-400 rounded-full" />
                                </span>
                            </h3>
                        </div>

                        <div className="mb-12">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg">
                                <p className="text-lg mb-6 leading-relaxed text-white">
                                    Siamo un team giovane e intraprendente, conosciamo il linguaggio dei Social e ci occupiamo di marketing a 360 gradi.
                                </p>
                                <p className="text-xl font-bold text-white">
                                    Non lasciamo nulla al caso: seguiamo ogni fase con <span className="font-extrabold text-blue-200">RIGORE, TRASPARENZA E RESPONSABILITÀ!</span>
                                </p>
                            </div>
                        </div>

                        <div className="mb-12">
                            <div className="grid gap-6 mb-10">
                                <div className="group flex items-center gap-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg">
                                    <div className="shrink-0 w-16 h-16 bg-linear-to-br from-blue-400/20 to-blue-300/30 rounded-2xl flex items-center justify-center">
                                        <svg className="w-8 h-8 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h5 className="text-xl font-bold mb-2 text-blue-200">
                                            Ci definiamo:
                                        </h5>
                                        <p className="leading-relaxed text-white">
                                            • Devoti al risultato<br /> • Ossessivi con il cliente (nel senso buono)<br /> • Determinati e efficaci
                                        </p>
                                    </div>
                                </div>

                                <div className="group flex items-center gap-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg">
                                    <div className="shrink-0 w-16 h-16 bg-linear-to-br from-blue-400/20 to-blue-300/30 rounded-2xl flex items-center justify-center">
                                        <svg className="w-8 h-8 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h5 className="text-xl font-bold mb-2 text-blue-200">
                                            Un mix tra:
                                        </h5>
                                        <p className="leading-relaxed text-white">
                                            Consulenti, creativi, operatori e cani da guardia della performance
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center">
                                <h4 className="text-2xl font-bold mb-6 text-white">
                                    NOI CI METTIAMO LA FACCIA … E TU?
                                </h4>
                                <button
                                    onClick={async () => {
                                        const isAuth = await checkAuth()
                                        if (isAuth) {
                                            window.location.href = '/video-letter'
                                        } else {
                                            openModal('video-letter')
                                        }
                                    }}
                                    className="font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 shadow-lg hover:shadow-xl bg-white text-[#2e54a1] border-2 border-white hover:scale-105"
                                >
                                    INIZIA QUI
                                </button>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </section>
    )
}

function TeamCard({ member, index, isMobile }: {
    member: TeamMember,
    index: number,
    isMobile: boolean
}) {
    if (isMobile) {
        const CardContent = (
            <div className="w-full h-96 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all duration-300 border border-white/30">
                <div className="relative w-36 h-36 mb-6 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-linear-to-tr from-[#2e54a1] via-[#4f75c7] to-[#2e54a1] p-1.25">
                        <div className="w-full h-full rounded-full overflow-hidden bg-white">
                            <Image
                                src={member.photo}
                                alt={`${member.name} - ${member.role} VittoriConsulting Marketing Roma`}
                                width={200}
                                height={200}
                                className={teamPhotoClassName(member.name)}
                                style={teamPhotoStyle(member.name)}
                            />
                        </div>
                    </div>
                </div>

                <h3 className="font-bold text-white mb-3 text-xl">
                    {member.name}
                </h3>

                <p className="text-blue-200 font-semibold mb-4 text-base">
                    {member.role}
                </p>

                <blockquote className="text-white/90 italic leading-relaxed text-sm">
                    &ldquo;{member.quote}&rdquo;
                </blockquote>
            </div>
        )

        return (
            <motion.div
                initial={{
                    opacity: 0,
                    scale: 0.8
                }}
                whileInView={{
                    opacity: 1,
                    scale: 1
                }}
                transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut"
                }}
                viewport={{ once: true }}
                className="shrink-0 w-72"
            >
                {member.name === 'Lorenzo' ? (
                    <a
                        href="https://lollo.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block cursor-pointer"
                    >
                        {CardContent}
                    </a>
                ) : (
                    CardContent
                )}
            </motion.div>
        )
    }


    const CardContent = (
        <div className="w-full h-80 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-4 flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all duration-300 border border-white/30">
            <div className="relative w-32 h-32 mb-4 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-linear-to-tr from-[#2e54a1] via-[#4f75c7] to-[#2e54a1] p-1">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                        <Image
                            src={member.photo}
                            alt={`${member.name} - ${member.role} VittoriConsulting Marketing Roma`}
                            width={180}
                            height={180}
                            className={teamPhotoClassName(member.name)}
                            style={teamPhotoStyle(member.name)}
                        />
                    </div>
                </div>
            </div>

            <h3 className="font-bold text-white mb-2 text-lg">
                {member.name}
            </h3>

            <p className="text-blue-200 font-semibold mb-3 text-sm">
                {member.role}
            </p>

            <blockquote className="text-white/90 italic leading-relaxed text-xs">
                &ldquo;{member.quote}&rdquo;
            </blockquote>
        </div>
    )

    return (
        <div className="shrink-0 w-70">
            {member.name === 'Lorenzo' ? (
                <a
                    href="https://lollo.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block cursor-pointer"
                >
                    {CardContent}
                </a>
            ) : (
                CardContent
            )}
        </div>
    )
}