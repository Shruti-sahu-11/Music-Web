"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
  {
    title: "Interactive Music Lessons",
    description:
      "Learn music like never before! Our interactive lessons let students practice instruments, vocals, and theory with real-time feedback from expert instructors. Build your skills step-by-step in a fun and engaging way.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--violet-500),var(--pink-500))] text-white">
        Interactive Music Lessons
      </div>
    ),
  },
  {
    title: "Live Performances & Jamming",
    description:
      "Perform live with classmates and mentors in virtual jam sessions. Experience the thrill of teamwork, rhythm, and creativity while enhancing your stage confidence and musical coordination.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="https://cdn.pixabay.com/photo/2015/09/05/12/53/violin-924349_1280.jpg"
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="live performance"
        />
      </div>
    ),
  },
  {
    title: "Progress Tracking & Certificates",
    description:
      "Track your learning journey through progress reports and performance scores. Earn certificates after completing each level and share your musical achievements with pride!",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--amber-500),var(--rose-500))] text-white">
        Progress Tracking & Certificates
      </div>
    ),
  },
  {
    title: "Community & Collaboration",
    description:
      "Join a vibrant community of music lovers! Collaborate with other students, share your recordings, and participate in contests and workshops to grow together as artists.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Community & Collaboration
      </div>
    ),
  },
];


const WhyChooseUs = () => {
  return (
    <div className="w-full py-4">
      <StickyScroll content={musicSchoolContent} />
    </div>
  );
}

export default WhyChooseUs