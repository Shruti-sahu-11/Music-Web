'use client';
import Link from 'next/link'
import React from 'react'
import { HoverEffect } from './ui/card-hover-effect'
import { FaGuitar, FaMicrophoneAlt, FaMusic, FaDrum, FaHeadphonesAlt } from 'react-icons/fa';



const projects = [
  {
    title: "🎸 Guitar Essentials: From Strings to Stage",
    description:
      "Learn the fundamentals of guitar playing with live demonstrations by our expert instructors. Perfect for beginners who want to build a strong foundation and perform confidently.",
    link: (
      <Link
        href="/register"
        className="inline-flex items-center gap-2 text-blue-600 hover:underline"
      >
        <FaGuitar /> Register for Guitar Webinar
      </Link>
    ),
  },
  {
    title: "🎤 Find Your Voice: Vocal Training Workshop",
    description:
      "Discover the techniques to improve your vocal range, tone, and breathing control. Join our professional vocal coaches for an interactive and inspiring session.",
    link: (
      <Link
        href="/register"
        className="inline-flex items-center gap-2 text-pink-600 hover:underline"
      >
        <FaMicrophoneAlt /> Join Vocal Session
      </Link>
    ),
  },
  {
    title: "🎹 Music Theory Made Fun",
    description:
      "Understand scales, chords, rhythm, and harmony through real-time examples. A must-attend webinar for aspiring composers and instrumentalists.",
    link: (
      <Link
        href="/register"
        className="inline-flex items-center gap-2 text-green-600 hover:underline"
      >
        <FaMusic /> Enroll for Theory Class
      </Link>
    ),
  },
  {
    title: "🥁 Rhythm & Beats Workshop",
    description:
      "Dive into the world of percussion! Learn how to create and maintain rhythm patterns using drums and cajón. Great for all music lovers who love to groove.",
    link: (
      <Link
        href="/register"
        className="inline-flex items-center gap-2 text-orange-600 hover:underline"
      >
        <FaDrum /> Join Drum Workshop
      </Link>
    ),
  },
  {
    title: "🎧 Music Production 101: Create Your First Track",
    description:
      "Step into the digital music world! Learn how to record, mix, and produce professional tracks using modern tools and techniques.",
    link: (
      <Link
        href="/register"
        className="inline-flex items-center gap-2 text-purple-600 hover:underline"
      >
        <FaHeadphonesAlt /> Start Producing Music
      </Link>
    ),
  },
];


const UpcomingWebinars = () => {
  return (
    <div className='p-12 bg-gray-900'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6'>
            <div className='text-center'>
                <h2 className='text-base text-teal-600 font-semibold tracking-wider uppercase'>
                    FEATURED WEBINARS
                </h2>
                <p>Enhance Your Musical Journey</p>
            </div>
            <div className='mt-10'>
                <div className="max-w-5xl mx-auto px-8">
                <HoverEffect items={projects.map(webinar => (
                    {
                        title: webinar.title,
                        description: webinar.description,
                        link: '/'
                    }
                ))} />
                </div>
            </div>
            <div className='mt-10 text-center'>
                <Link href={"/"} 
                className='px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200'
                >
                    View All Webinars
                </Link>
            </div>
        </div>
    </div>
  )
}

export default UpcomingWebinars