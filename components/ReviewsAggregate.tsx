'use client';

import { motion } from 'framer-motion';

export const reviews = [
  // Synced from Trustpilot (all 17) and Google (5 newest visible signed out) on Dec 2, 2026, newest first.
  // Left out: reviews by DMR team members (Nako Amare, Max De Leonardis) and second reviews from the same person.
  {
    id: "melissa-tindall",
    name: "Melissa Tindall",
    company: "",
    location: 'US',
    rating: 5,
    text: "I had a great experience working with DMR on my custom website! Their team was incredibly responsive, receptive to all of my ideas, and quick to incorporate feedback throughout the process. They really understand the luxury real estate market and what goes into building a website that reflects an agent’s brand while also being functional and effective. I highly recommend them!",
    date: "November 2026",
    source: "Google",
  },
  {
    id: "alexa-devaney",
    name: "Alexa Devaney",
    company: "The Oppenheim Group",
    location: 'US',
    rating: 5,
    text: "Andrew left a great impression on me from the start which is what gained my business. As we continue to dive deeper, he continued to impress me. His communication, follow through, timeliness and commitment are reflected at every turn. He is certainly someone I would recommend and he’s got the team behind him to pull it off.",
    date: "September 25, 2026",
    source: "Trustpilot",
  },
  {
    id: "carole-tierney",
    name: "Carole Tierney",
    company: "Coldwell Banker Realty",
    location: 'US',
    rating: 5,
    text: "Andy Rohm and the team at DMR Media have been exceptional to work with. Andy took the time to meet with me over Zoom, listen carefully to my goals, and understand how I wanted to grow my real estate business. Through thoughtful questions and strategic conversations, he developed solutions focused on brand awareness, digital advertising, precise audience targeting, and meaningful lead conversion, all while remaining true to my personal brand. Andy continually monitors and adjusts my campaigns to improve performance and ensure my marketing stays effective. I highly recommend DMR Media.",
    date: "September 19, 2026",
    source: "Trustpilot",
  },
  {
    id: "tony-jordan-ruffi",
    name: "Tony Jordan Ruffi",
    company: "",
    location: 'US',
    rating: 5,
    text: "A year ago, my Google My Business profile was taken down. As a result, my ranking significantly dropped & I thought I was going to have a year before I recovered because leads dried up overnight. Andrew & his team at DMR got me back up in the top 5 within 3 months. If you need the best, hire the best aka DMR Media.",
    date: "September 4, 2026",
    source: "Trustpilot",
  },
  {
    id: "sarah-vogelsang",
    name: "Sarah Vogelsang",
    company: "",
    location: 'US',
    rating: 5,
    text: "Andrew and his team have been great to work with. Enthusiastic, knowledgeable, and quick to respond. It feels like a true partnership, as they are as invested in our success as we are!",
    date: "July 21, 2026",
    source: "Trustpilot",
  },
  {
    id: "zach-jones",
    name: "Zach Jones",
    company: "",
    location: 'US',
    rating: 5,
    text: "THE best experience I have had working with a media specialist, Fast response time and most importantly knowledgeable. Andrew is a master at his craft, honest, transparent and it feels like a partnership not a product. I know our company is in good hands. I highly recommend!",
    date: "July 2026",
    source: "Google",
  },
  {
    id: "sj-tuazon",
    name: "SJ Tuazon",
    company: "",
    location: 'US',
    rating: 5,
    text: "What impressed me most about DMR Media is how structured and data-driven everything is. You’re not left guessing what’s working because they give clear direction, priorities, and show exactly where your effort should go. Before working with them, we were doing a lot of busy marketing that didn’t really move the needle. They helped simplify everything and focus on actions that actually bring in results, which saved us time and made our process more efficient. They’re also very straightforward. No overpromising and no fluff, just consistent execution and honest feedback.",
    date: "May 2026",
    source: "Google",
  },
  {
    id: "gregg-rossman",
    name: "Gregg Rossman",
    company: "Keller Williams St. Petersburg",
    location: 'US',
    rating: 5,
    text: "The DMR team has made everything super simple to understand and handle so much of the setup. Already getting leads after a week!",
    date: "April 29, 2026",
    source: "Trustpilot",
  },
  {
    id: "sandy-reavill",
    name: "Sandy Reavill",
    company: "Willowbrook Realty",
    location: 'US',
    rating: 5,
    text: "We’ve had an outstanding experience working with Andrew Rohm and Max Deleonardis at DMR Media. Their website management and search engine placement services have been exceptional. They are fast, reliable, and always provide smart, practical advice that truly makes a difference. Since partnering with them, our web traffic has increased tremendously, and we’re seeing real results from their work. They are responsive, professional, and clearly experts in what they do.",
    date: "March 2, 2026",
    source: "Trustpilot",
  },
  {
    id: "david-heine",
    name: "David Heine",
    company: "",
    location: 'US',
    rating: 5,
    text: "Andrew and Max are amazing at online lead Gen. They are extremely skilled in their craft and passionate about what they do. They are true advisors with the ability to breakdown a complex system into manageable steps and provide transparent and honest feedback and guidance along the way.",
    date: "March 2, 2026",
    source: "Trustpilot",
  },
  {
    id: "leo-jorge",
    name: "Leo Jorge",
    company: "",
    location: 'US',
    rating: 5,
    text: "Very adaptable, professional, strong understanding of the real estate & advertising industry.",
    date: "February 22, 2026",
    source: "Trustpilot",
  },
  {
    id: "susie-brown",
    name: "Susie Brown",
    company: "",
    location: 'US',
    rating: 5,
    text: "Andrew was fast, easy to work with, and built a great site with very little direction from me. He immediately understood what I was going for, and I'm very happy with the results.",
    date: "December 22, 2025",
    source: "Trustpilot",
  },
  {
    id: "linda-farwell",
    name: "Linda Farwell",
    company: "Marquis + Farwell Team",
    location: 'US',
    rating: 5,
    text: "We interviewed a few different companies and had follow up meetings scheduled with them. Once we met with Andrew at DMR, it was a done deal. In one meeting he not only presented himself in clear, easy to understand terms, but was very patient with us in explaining how all this works (this stuff is way over my head). He also gave us instant tips without even knowing if we were going to use him. Once we hung up, we cancelled all the other meetings and decided to go with DMR. They have been fantastic.",
    date: "December 9, 2025",
    source: "Trustpilot",
  },
  {
    id: "samantha-marquis",
    name: "Samantha Marquis",
    company: "Marquis + Farwell Team",
    location: 'US',
    rating: 5,
    text: "We had been looking into SEO for a bit and interviewed some other companies. After each interview, we walked away feeling like we had to think about it. This was absolutely not the case with DMR. From the start, we knew their company was the right fit. We were thoroughly impressed with their knowledge, their willingness to give us tips immediately, and their easy communication style. SEO can be intimidating and daunting, but DMR holds your hand, answers your questions, and has great follow through. We highly recommend them.",
    date: "December 9, 2025",
    source: "Trustpilot",
  },
  {
    id: "william-breaden",
    name: "William Breaden",
    company: "Eagan Luxury",
    location: 'US',
    rating: 5,
    text: "Andrew was great to work with on setting up new Real Estate website and getting everything linked and functional. He was always willing to listen and help guide us through the process to get what we considered to be the best outcome. We highly recommend him.",
    date: "December 9, 2025",
    source: "Trustpilot",
  },
  {
    id: "iris-harlow",
    name: "Iris Harlow",
    company: "",
    location: 'US',
    rating: 5,
    text: "I worked with DMR and ranked within the first week! It was awesome!",
    date: "October 21, 2025",
    source: "Trustpilot",
  },
  {
    id: "justin",
    name: "Justin",
    company: "",
    location: 'US',
    rating: 5,
    text: "Andrew & his team are great communicators and definitely know their stuff. True professionals!",
    date: "October 16, 2025",
    source: "Trustpilot",
  },
  {
    id: "jade-goodhue",
    name: "Jade Goodhue",
    company: "Legendary Real Estate Services",
    location: 'US',
    rating: 5,
    text: "We started working with Andrew about a month ago. He's articulate, responsive, and provides amazing weekly updates. He's taken the time to really explain what the issues were on why we weren't ranking despite all our blogs and videos.",
    date: "2025",
    source: "Google",
  },
  {
    id: "tara-parks",
    name: "Tara Parks",
    company: "",
    location: 'US',
    rating: 5,
    text: "Andrew is very knowledgeable about building websites and SEO best practices and he completes changes very quickly. I highly recommend DMR Media Specialists for your next project or website build.",
    date: "2025",
    source: "Google",
  },
  {
    id: "marsha-vanark",
    name: "Marsha VanArk",
    company: "",
    location: 'US',
    rating: 5,
    text: "Andrew was so helpful! I asked him to see why my website was coming up in unrelated searches. He went above and beyond to investigate the problems. He provided me with valuable insight and feedback that helped me move forward and solve the problems. Thank you so much, Andrew!!!",
    date: "2025",
    source: "Google",
  },
  {
    id: "andy-peterson",
    name: "Andy Peterson",
    company: "",
    location: 'US',
    rating: 5,
    text: "Andrew worked with me personally to completely change my presence online, with a perfect mix of personal and professional. He was always on time, asking the right questions and got it done fast. Highly recommend and will be working with him consistently.",
    date: "2024",
    source: "Google",
  },
  {
    id: "w-john-coletta",
    name: "W. John Coletta",
    company: "",
    location: 'US',
    rating: 5,
    text: "DMR Media Specialists is a top-notch business! They brilliantly transformed my website! They are fast; they are great communicators; and they contacted me every step of the way, making sure that I was satisfied. Not only are they on the ball, but they deliver exceptional results.",
    date: "2024",
    source: "Google",
  },
  {
    id: "jason-rohm",
    name: "Jason Rohm",
    company: "",
    location: 'US',
    rating: 5,
    text: "I hired DMR Media to recreate and update my web presence. I was very happy with the outcome. They have continued to follow up with support and updates after the project was complete.",
    date: "2024",
    source: "Google",
  },
  {
    id: "allison-shuler",
    name: "Allison Shuler",
    company: "",
    location: 'US',
    rating: 5,
    text: "DMR built a website for the coffee shop that I manage. I worked directly with the owner who was very helpful and provided excellent service! Would definitely recommend DMR to anyone looking for a personalized website to help grow their business!",
    date: "2024",
    source: "Google",
  },
];

const ReviewsAggregate = () => {
  const averageRating = 5;
  const videoId = 'ng_7ysEAlkc';
  const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;

  return (
    <section className="py-20 bg-white">
      <div className="container-max">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="uppercase tracking-[0.35em] text-[11px] text-[var(--color-ink-300)] mb-4 block">
              Trusted by Real Estate Professionals
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[var(--color-off-black)] mb-4 tracking-tight">
              What Our Clients Say
              <span className="text-[var(--color-trust)] text-[1.05em]">.</span>
            </h2>
            
            {/* Aggregate Score */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-5xl font-serif font-light text-[var(--color-off-black)]">
                    {averageRating}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-6 h-6 text-[var(--color-trust)]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-base text-[var(--color-ink-300)]">
                  Based on Google & Trustpilot
                </p>
              </div>
            </div>
          </motion.div>

          {/* Reviews Grid - Including Video */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Video Testimonial - Styled as a review card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0 }}
              className="rounded-[24px] border border-[var(--color-ink-200)] bg-white/80 backdrop-blur-sm p-6 hover:border-[var(--color-trust)] transition-colors duration-300 flex flex-col overflow-hidden"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-[var(--color-trust)]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Video */}
              <div className="relative w-full mb-6 flex-grow" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={embedUrl}
                  title="DMR Media Client Testimonial"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full rounded-[16px]"
                  style={{ border: 'none' }}
                />
              </div>

              {/* Reviewer Info */}
              <div className="mt-auto pt-4 border-t border-[var(--color-ink-200)]">
                <div className="font-serif font-light text-[var(--color-off-black)] text-lg">
                  Video Testimonial
                </div>
                <div className="text-xs text-[var(--color-ink-300)] mt-1">
                  Client Success Story
                </div>
              </div>
            </motion.div>
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: (index + 1) * 0.1 }}
                className="rounded-[24px] border border-[var(--color-ink-200)] bg-white/80 backdrop-blur-sm p-6 hover:border-[var(--color-trust)] transition-colors duration-300 flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-[var(--color-trust)]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-base text-[var(--color-ink-300)] leading-relaxed mb-6 flex-grow italic">
                  "{review.text}"
                </blockquote>

                {/* Reviewer Info */}
                <div className="mt-auto pt-4 border-t border-[var(--color-ink-200)]">
                  <div className="font-serif font-light text-[var(--color-off-black)] text-lg">
                    {review.name}
                  </div>
                  {review.company && (
                    <div className="text-sm text-[var(--color-trust)] font-semibold mt-1">
                      {review.company}
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-1">
                    <div className="text-xs text-[var(--color-ink-300)]">
                      {review.date}
                    </div>
                    {review.source && (
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-300)] bg-[var(--color-ink-200)] px-2 py-0.5 rounded-full">
                        {review.source}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReviewsAggregate;

