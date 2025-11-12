'use client';
import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { cn } from "../utils/cn";

const musicSchoolTestimonials = [
  {
    quote:
      "Joining this music school completely changed my perspective on learning. The teachers are patient, creative, and truly passionate about helping us grow.",
    name: "Aarav Mehta",
    title: "Guitar Student",
  },
  {
    quote:
      "My daughter’s confidence has soared since she started piano lessons here. The instructors make learning fun while focusing on real skill-building.",
    name: "Priya Sharma",
    title: "Parent of Piano Student",
  },
  {
    quote:
      "The online vocal sessions are so interactive and motivating! I’ve improved my voice control and learned techniques I never knew before.",
    name: "Ishita Nair",
    title: "Vocal Student",
  },
  {
    quote:
      "From classical to modern beats, this school gives you the freedom to explore your style. The jam sessions are the highlight of my week!",
    name: "Rohan Verma",
    title: "Drums Student",
  },
  {
    quote:
      "As a beginner, I was nervous at first, but the instructors made everything easy to understand. Now I can play my favorite songs confidently.",
    name: "Simran Kaur",
    title: "Keyboard Beginner",
  },
  {
    quote:
      "The curriculum is well-structured and personalized. I love how they focus equally on theory, performance, and creativity.",
    name: "Ananya Gupta",
    title: "Music Theory Student",
  },
];



const MusicSchoolTestimonials = () => {
  return (
    <div className="h-160 flex flex-col dark:bg-black dark:bg-grid-white/[0.02] items-center justify-center relative overflow-hidden">

        <div
        className={cn(
          "absolute inset-0",
          "bg-size-[20px_20px]",
          "bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:bg-[linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />

        <h2 className="text-3xl font-bold text-center mb-8 z-10">Hear our Harmony: Voices of success</h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl">
            <InfiniteMovingCards
            items={musicSchoolTestimonials}
            direction="right"
            speed="slow"
      />
        </div>
        </div>
    </div>
  )
}

export default MusicSchoolTestimonials