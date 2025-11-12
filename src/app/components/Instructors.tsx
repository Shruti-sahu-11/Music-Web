'use client';
import React from 'react'
import { WavyBackground } from './ui/wavy-background'
import { AnimatedTooltip } from "./ui/animated-tooltip";


const people = [
  {
    id: 1,
    name: "John Doe",
    designation: "Classical Vocal Trainer",
    image:
      "https://media.istockphoto.com/id/1323649937/photo/handsome-mature-manager-with-arms-crossed-looking-at-camera-smiling-standing-in-modern-office.jpg?s=612x612&w=0&k=20&c=ixW0R5hp6HDOs7MqWk7-JDDOMlE8bCjLb67zYz5c2tU=",
  },
  {
    id: 2,
    name: "Robert Johnson",
    designation: "Songwriting & Composition Coach",
    image:
      "https://media.istockphoto.com/id/2237820263/photo/head-shot-portrait-of-middle-aged-40s-male-office-employee.jpg?s=612x612&w=0&k=20&c=Rhe52x0sZz06FXBsGaTsXZp4fJG13IxdZ0JzC_zcyMs=",
  },
  {
    id: 3,
    name: "Jane Smith",
    designation: "Ear Training & Sight Reading Trainer",
    image:
      "https://media.istockphoto.com/id/2230096553/photo/portrait-confident-middle-aged-businesswoman-posing-with-crossed-arms.jpg?s=612x612&w=0&k=20&c=YiAI4Bg7O22UF4mU5gXx6hHEHz7pWhtA9UN1V4EOWf8=",
  },
  {
    id: 4,
    name: "Emily Davis",
    designation: "Group Lesson Coordinator",
    image:
      "https://media.istockphoto.com/id/1454530401/photo/successful-businessman-in-modern-office-working-on-laptop.jpg?s=612x612&w=0&k=20&c=6aeMP2UUEE8dxE2zKx6gA2vKTWg7WiVSf8jO_wZmwCM=",
  },
  {
    id: 5,
    name: "Tyler Durden",
    designation: "Improvisation & Jazz Instructor",
    image:
      "https://media.istockphoto.com/id/2189153631/photo/indian-curly-hair-young-adult-gen-z-business-woman-staff-worker-standing-proud-look-cam.jpg?s=612x612&w=0&k=20&c=xIFWRu24s8DAA7lYR5KUzKFxtMS2MbqveycRXyfFDSI=",
  },
  {
    id: 6,
    name: "Dora",
    designation: "Folk / Fusion Music Trainer",
    image:
      "https://media.istockphoto.com/id/2181115630/photo/confident-businesswoman-in-modern-office.jpg?s=612x612&w=0&k=20&c=bJzs_dEBcSRPvo9BL1BesqWoYlxVmR2VqzHC0NMCd_0=",
  },
];

const Instructors = () => {
  return (
    <div className='relative h-160 overflow-hidden flex items-center justify-center'>
        <WavyBackground className='w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full'>
            <h2 className='text-2xl md:text-4xl lg:text-7xl text-white font-bold text-center mb-8'>Meet Our Instructors</h2>
            <p className='text-base md:text-lg text-white text-center mb-4'>Discover the talented professionals who will guide your musical journey</p>
             <div className="flex flex-row items-center justify-center mb-10 w-full">
                <AnimatedTooltip items={people} />
             </div>
        </WavyBackground>
    </div>
  )
}

export default Instructors