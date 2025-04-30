// ✅ page.tsx — Full Scrollable Video + Section Page
'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import JoinModal from '../components/JoinModal';
import AnimatedSection from '../components/AnimatedSection';
import VideoSection from '../components/VideoSection';
import { motion } from 'framer-motion';
import VideoScrollShowcase from '../components/VideoScrollShowcase';
import VideoScrollStacked from '../components/VideoScrollStacked';


export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-white text-gray-900">
      <Navbar />
      <VideoScrollShowcase />

      {/* 🌍 Cinematic Video Scroll Sections */}
      <VideoSection
        id="hero"
        src="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/green_deplete.mp4"
        title="A Plastic-Free Marketplace"
        description="Recylyx connects the world's most sustainable vendors in one eco-conscious platform."
        poster="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/green_deplete.jpg"
      />

      <VideoSection
        id="forest"
        src="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/forest_fires.mp4"
        title="A Planet in Flames"
        description="Climate change is real. We're here to help fix it."
        poster="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/forest_fires.jpg"
      />

      <VideoSection
        id="plastic"
        src="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/plastic_pollution.mp4"
        title="End Plastic Pollution"
        description="Every product here avoids plastic. Period."
        poster="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/plastic_pollution.jpg"
      />

      <VideoSection
        id="earth"
        src="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/earth_polluted_short.mp4"
        title="A Polluted Earth is No Home"
        description="Recylyx is built to reverse this damage. Join us."
        poster="https://greenmedia.s3.us-east-2.amazonaws.com/website/media/landing/earth_polluted_short.jpg"
      />

      {/* 🌱 Vision */}
      <AnimatedSection>
        <section
          id="vision"
          className="bg-green-50 w-full flex flex-col justify-center items-center min-h-screen text-center px-6 snap-start"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Vision</h2>
          <p className="max-w-2xl text-lg text-gray-700">
            We envision a world free from plastic, powered by biodegradable materials and global collaboration.
          </p>
        </section>
      </AnimatedSection>

      {/* 🧱 Materials */}
      <AnimatedSection delay={0.2}>
        <section
          id="materials"
          className="bg-emerald-100 w-full flex flex-col justify-center items-center min-h-screen text-center px-6 snap-start"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Materials</h2>
          <p className="max-w-2xl text-center text-lg text-gray-700">
            From bamboo to hemp and coconut fiber, every material on Recylyx is planet-safe and future-ready.
          </p>
        </section>
      </AnimatedSection>

      {/* 🌍 Impact */}
      <AnimatedSection delay={0.4}>
        <section
          id="impact"
          className="bg-lime-100 w-full flex flex-col justify-center items-center min-h-screen text-center px-6 snap-start"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Global Impact</h2>
          <p className="max-w-2xl text-center text-lg text-gray-700">
            We partner with ethical brands and ship worldwide with carbon-neutral logistics.
          </p>
        </section>
      </AnimatedSection>

      {/* 🎯 Call to Action (Bottom Section) */}
      <AnimatedSection>
        <section
          id="join"
          className="bg-emerald-50 w-full min-h-[60vh] flex items-center justify-center snap-start"
        >
          <h2 className="text-3xl font-bold text-emerald-800">Thanks for your interest! 🚀</h2>
        </section>
      </AnimatedSection>

      <JoinModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      <motion.button
        onClick={() => setModalOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 2 }}
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-emerald-700 transition-colors"
      >
        Join Waitlist
      </motion.button>
    </main>
  );
}
