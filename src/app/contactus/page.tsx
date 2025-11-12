"use client";

import { PlaceholdersAndVanishInput } from "../components/ui/placeholders-and-vanish-input";

export default function PlaceholdersAndVanishInputDemo() {
  const placeholders = [
    "What instruments do you teach?",
    "How can I enroll in guitar classes?",
    "Do you offer online music lessons?",
    "What are the class timings?",
    "How do I book a trial session?",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submitted");
  };
  return (
    <div className="h-160 flex flex-col justify-center  items-center gap-4 px-4">
      <h2 className="mb-10 sm:mb-20 text-xl text-center sm:text-5xl dark:text-white text-black">
        Ask Us Anything About Music School!
      </h2>
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={onSubmit}
      />
      
    </div>
  );
}
