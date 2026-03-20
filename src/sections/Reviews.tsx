import { motion } from 'framer-motion'

const reviews = [
  {
    name: 'Ananya R.',
    rating: 5,
    text: "Such a peaceful stay! The villa was spotless, the surroundings were beautiful, and the silence was exactly what we needed. Waking up to the mountain view from the balcony was the highlight of our trip.",
    tag: 'Peaceful Stay',
  },
  {
    name: 'Karthik M.',
    rating: 5,
    text: "Perfect for our small group getaway. The 2BHK setup gave everyone enough space and privacy. The kitchen was well-equipped, and the caretaker was very helpful throughout our stay.",
    tag: 'Small Group Getaway',
  },
  {
    name: 'Priya & Suresh',
    rating: 4,
    text: "A great escape from the city chaos. We drove down from Bangalore on a Friday evening and it felt like a different world. The fresh air, greenery, and calm made it hard to leave on Sunday!",
    tag: 'City Escape',
  },
]

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-4 w-4 ${filled ? 'text-amber-400' : 'text-stone-200'}`}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-20 lg:py-28">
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
            Guest Reviews
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-stone-800 sm:text-4xl">
            What our guests say
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-stone-500">
            Real experiences from families, couples, and friends who made
            Elephant Hill their home for a weekend.
          </p>
        </motion.div>

        {/* Review cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group flex flex-col justify-between rounded-2xl border border-stone-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              {/* Top: quote icon + tag */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  {/* Quote icon */}
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-800 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
                    </svg>
                  </div>

                  {/* Tag */}
                  <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-600">
                    {review.tag}
                  </span>
                </div>

                {/* Review text */}
                <p className="text-sm leading-relaxed text-stone-600">
                  {review.text}
                </p>
              </div>

              {/* Bottom: name + stars */}
              <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-5">
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-400">
                    Google Review
                  </p>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon key={star} filled={star <= review.rating} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google rating bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-col items-center justify-center gap-3 rounded-2xl border border-stone-100 bg-stone-50 p-6 sm:flex-row sm:gap-6"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-stone-800">4.4</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4].map((s) => (
                <StarIcon key={s} filled />
              ))}
              <StarIcon filled={false} />
            </div>
          </div>
          <div className="h-px w-12 bg-stone-200 sm:h-5 sm:w-px" />
          <p className="text-sm text-stone-500">
            Rated <span className="font-semibold text-stone-700">4.4 out of 5</span> on Google Reviews
          </p>
        </motion.div>
      </div>
    </section>
  )
}
