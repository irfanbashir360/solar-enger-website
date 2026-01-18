'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();

  const rotatingWords = [
    'Solar Panels',
    'Inverters',
    'Batteries',
    'Mounting Systems',
    'Complete Solutions',
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  // Pre-generate particle positions and animations (fixed values)
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    width: 20 + (i * 7) % 40,
    height: 20 + (i * 7) % 40,
    left: (i * 23.7) % 100,
    top: (i * 31.3) % 100,
    xOffset: ((i * 17) % 100) - 50,
    yOffset: ((i * 29) % 100) - 50,
    duration: 8 + (i * 0.7) % 4,
    delay: (i * 0.4) % 2,
  }));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingWords.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Advanced Animated Mesh Background */}
      <div className="absolute inset-0">
        {/* Animated Grid Pattern */}
        <motion.div
          className="absolute inset-0 opacity-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2 }}
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid-pattern"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="0.5"
                  opacity="0.4"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </motion.div>

        {/* Animated Mesh Lines */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                top: `${(i * 12.5)}%`,
                left: 0,
                width: '100%',
                height: '1px',
                background: `linear-gradient(90deg, transparent, #10B981, transparent)`,
                opacity: 0.2,
              }}
              animate={{
                x: [0, 100, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 2 + i * 0.25,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Vertical Mesh Lines */}
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${(i * 10)}%`,
                top: 0,
                width: '1px',
                height: '100%',
                background: `linear-gradient(180deg, transparent, #10B981, transparent)`,
                opacity: 0.2,
              }}
              animate={{
                y: [0, 100, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 2.5 + i * 0.2,
                repeat: Infinity,
                delay: i * 0.1,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Additional glowing effect for intersection points */}
        {[...Array(12)].map((_, i) => {
          const x = (i * 8.33) % 100;
          const y = (i * 6.67) % 100;
          return (
            <motion.div
              key={`glow-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: '4px',
                height: '4px',
                background: '#10B981',
                boxShadow: '0 0 10px #10B981, 0 0 20px #10B981',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2 + (i * 0.2),
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          );
        })}

        {/* Animated Particles/Orbs */}
        {particles.map((particle) => (
          <motion.div
            key={`particle-${particle.id}`}
            className="absolute rounded-full blur-xl"
            style={{
              width: `${particle.width}px`,
              height: `${particle.height}px`,
              background: `radial-gradient(circle, #10B981, transparent)`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              x: [0, particle.xOffset, 0],
              y: [0, particle.yOffset, 0],
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Flowing Energy Waves */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, rgba(16, 185, 129, 0.1) 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, rgba(245, 158, 11, 0.08) 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: 2,
            ease: 'easeInOut',
          }}
        />

        {/* Animated Connection Lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          {[...Array(12)].map((_, i) => {
            const x1 = 10 + (i * 7) % 90;
            const y1 = 15 + (i * 11) % 85;
            const x2 = 20 + ((i * 13) % 80);
            const y2 = 25 + ((i * 7) % 75);
            return (
              <motion.div
                key={`line-${i}`}
                className="absolute"
                style={{
                  left: `${x1}%`,
                  top: `${y1}%`,
                  width: `${Math.abs(x2 - x1)}%`,
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, #10B981, transparent)',
                  transform: `rotate(${Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI)}deg)`,
                  transformOrigin: '0 0',
                }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 0.3 }}
                transition={{
                  duration: 3 + i * 0.3,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  delay: i * 0.2,
                }}
              />
            );
          })}
        </div>

        {/* Pulsing Solar Panel Icons */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`icon-${i}`}
              className="absolute"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 30}%`,
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.05, 0.15, 0.05],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            >
              <svg width="80" height="50" viewBox="0 0 80 50">
                <rect x="5" y="10" width="20" height="30" fill="#10B981" rx="2" />
                <rect x="30" y="10" width="20" height="30" fill="#10B981" rx="2" />
                <rect x="55" y="10" width="20" height="30" fill="#10B981" rx="2" />
                <line x1="8" y1="18" x2="22" y2="18" stroke="#059669" strokeWidth="1" />
                <line x1="33" y1="18" x2="47" y2="18" stroke="#059669" strokeWidth="1" />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            <span className="block">{t('title')}</span>
            <span className="block mt-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {t('titleHighlight')}
            </span>
            <motion.span
              key={currentWordIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="block mt-4 text-accent"
            >
              {rotatingWords[currentWordIndex]}
            </motion.span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            {t('subtitle')}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            {t('description')}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href={`/${locale}/products`}
              className="px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {t('cta.shop')}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="px-8 py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {t('cta.quote')}
            </Link>
            <Link
              href={`/${locale}/services`}
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-white hover:text-gray-900"
            >
              {t('cta.learn')}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-white"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}