import { motion } from 'framer-motion'

const highlights = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    title: 'Near Nandi Hills',
    desc: "Located in the serene foothills of Nandi Hills — one of Bangalore's most loved getaway destinations.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
      </svg>
    ),
    title: '~17 km from Airport',
    desc: 'A short drive from Kempegowda International Airport — convenient for fly-in weekend trips.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    title: 'Sunrise Getaway',
    desc: 'Wake up to golden sunrises over the hills — perfect for early morning treks and nature walks.',
  },
]

export default function Location() {
  return (
    <section id="location" className="bg-stone-50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-stone-400">
            Location
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-stone-800 sm:text-4xl">
            Perfectly placed for a quick escape
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-stone-500">
            Tucked away in the quiet foothills near Nandi Hills, yet just minutes from
            the airport — the best of both worlds.
          </p>
        </motion.div>

        {/* Two-column layout: highlights + map */}
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: highlight cards */}
          <div className="flex flex-col gap-5">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group flex gap-4 rounded-2xl border border-stone-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-stone-800 text-white">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-stone-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-500">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Directions CTA */}
            <motion.a
              href="https://maps.app.goo.gl/YdKcc3H1KkqAbnFS9?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="mt-1 inline-flex w-fit items-center gap-2 rounded-lg bg-stone-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-stone-700 hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m0 0l3-3m-3 3l-3-3m12-3V15m0 0l3-3m-3 3l-3-3" />
              </svg>
              Get Directions
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </motion.a>
          </div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="overflow-hidden rounded-2xl border border-stone-100 shadow-sm"
          >
            {/* Embedded Google Map */}
            <iframe
              title="Elephant Hill Villa Cottage location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d77.683!3d13.370!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb1e119db0b5e5b%3A0x8efaboredce7f4bb!2sElephant%20Hill%20Villa%20Cottage!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="h-72 w-full sm:h-80 lg:h-full lg:min-h-[420px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Map footer */}
            <div className="flex items-center justify-between bg-white px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-stone-800">
                  Elephant Hill Villa Cottage
                </p>
                <p className="mt-0.5 text-xs text-stone-500">
                  Near Nandi Hills, Chikkaballapur, Karnataka
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/YdKcc3H1KkqAbnFS9?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600 transition-colors hover:bg-stone-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
