import React from 'react';

import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3">
                <h3 className='text-xl font-medium text-white'>About Us</h3>
                <div className="flex flex-col">
                    <p>Music School is a premier</p>
                    <p>institution dedicated to</p>
                    <p>teaching the art and science</p>
                    <p>music. We nurture talent.</p>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <h3 className="text-xl font-medium text-white">Quick Links</h3>
                <div className="flex flex-col">
                    <Link href="/">Home</Link>
                    <Link href="/">About</Link>
                    <Link href="/">Courses</Link>
                    <Link href="/contactus" target='_blank'>Contact</Link>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <h3 className="text-xl font-medium text-white">Follow Us</h3>
                <div className="flex flex-col">
                    <Link href="https://www.facebook.com" target='_blank'>Facebook</Link>
                    <Link href="https://x.com" target='_blank'>Twitter</Link>
                    <Link href="https://www.instagram.com" target='_blank'>Instagram</Link>
                    <Link href="https://www.youtube.com" target='_blank'>Youtube</Link>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <h3 className="text-xl font-medium text-white">Contact Us</h3>
                <div className="flex flex-col">
                    <p>New Delhi, India</p>
                    <p>Delhi 10001</p>
                    <p>Email: </p>
                    <p>music765@gmail.com</p>
                </div>
            </div>
        </div>
        <p className='text-center text-xs mt-10'>
            &copy; 2024 Music School. All Rights Reserverd.
        </p>
    </footer>
  )
}

export default Footer