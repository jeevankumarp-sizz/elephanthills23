import { motion } from 'framer-motion'

const highlights = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
    title: 'Private 2BHK Villa',
    desc: 'Entire villa exclusively yours — two bedrooms, a full kitchen, and spacious living areas.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253M12 10.5A11.953 11.953 0 004.157 7.582m0 0A8.959 8.959 0 003 12c0 .778.099 1.533.284 2.253" />
      </svg>
    ),
    title: 'Nature All Around',
    desc: 'Surrounded by lush greenery, hills, and fresh air — a world away from city life.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75 9.75 9.75 0 018.25 6c0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25 9.75 9.75 0 0012.75 21a9.753 9.753 0 009.002-5.998z" />
      </svg>
    ),
    title: 'Peace & Quiet',
    desc: 'No traffic, no crowds — just birdsong, starlit skies, and uninterrupted calm.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    title: 'Weekend Escape',
    desc: 'Just a short drive from Bangalore — perfect for a quick rejuvenating getaway.',
  },
]

export default function About() {
  return (
    <section id="stay" className="bg-stone-50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-stone-400">
            About the Stay
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-stone-800 sm:text-4xl">
            Your private villa in the hills
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-500">
            Elephant Hill Villa Cottage is a fully private 2BHK villa nestled in the serene
            foothills near Nandi Hills. Designed for comfort and tranquillity, it's the
            ideal retreat for couples, families, and small groups looking to unwind away
            from the city.
          </p>
        </motion.div>

        {/* Content grid: image + highlights */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-2xl"
          >
            <img
              src="/images/about.jpeg"
              alt="Villa exterior surrounded by nature"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Highlights */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-8">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-800 text-white">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-stone-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-500">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
