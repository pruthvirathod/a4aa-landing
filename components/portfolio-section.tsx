"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Sparkles, User, DollarSign, LayoutGrid, Target, Shield } from "lucide-react"

const portfolioItems = [
  {
    title: "Pop RSVP",
    description:
      "A no-mess event invite system that people actually answer. Simple Yes/Maybe/Can't buttons for rooftop hangs and study jams.",
    icon: Sparkles,
    image: "/images/pop-rsvp.png",
    url: "https://pop-in-rsvp-86.lovable.app/",
    tags: ["Events", "Social"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "OnePager",
    description:
      "Create your professional profile in minutes with customizable styles and live preview. Perfect for freelancers and consultants.",
    icon: User,
    image: "/images/one-pager.png",
    url: "https://effortless-profile-75.lovable.app/",
    tags: ["Portfolio", "Professional"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Splitmate",
    description:
      "The one-tap bill splitter that handles tax, tips, and multiple people. No more awkward payment conversations.",
    icon: DollarSign,
    image: "/images/splitmate.png",
    url: "https://splitmate-one-tap-bills-28.lovable.app/",
    tags: ["Finance", "Utility"],
    color: "from-cyan-500 to-teal-500",
  },
  {
    title: "Kanban Board",
    description:
      "Project management with automation. Track tasks across To Do, In Progress, Blocked, and Completed with smart workflows.",
    icon: LayoutGrid,
    image: "/images/kanban.png",
    url: "https://v0-kanban-board-three-beta.vercel.app/",
    tags: ["Productivity", "Teams"],
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "Kafue Gamma Grid",
    description:
      "CISO assessment platform for evaluating PE readiness and core competencies through comprehensive evaluation tools.",
    icon: Target,
    image: "/images/kafue.png",
    url: "https://kafue-gamma.vercel.app/",
    tags: ["Assessment", "Enterprise"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "CyberSafe NIST 2.0",
    description:
      "Cyber resilience assessment tool aligned with NIST Framework to evaluate and strengthen organizational cybersecurity defenses.",
    icon: Shield,
    image: "/images/cyber-assessment-tool.png",
    url: "https://cybersafe.rothian.com",
    tags: ["Security", "Compliance"],
    color: "from-red-500 to-pink-500",
  },
]

export function PortfolioSection() {
  return (
    <section className="py-16 md:py-24 px-6">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Vibe-Coded in{" "}
            <span className="bg-gradient-to-r from-primary via-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Minutes
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what's possible when you combine your vision with our vibe-coding technology. These tools were built in
            under 30 minutes each.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {portfolioItems.map((item, index) => (
          <motion.a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative block"
          >
            <div className="relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-20`} />
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />

                {/* Floating Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-5 h-5 text-gray-700" />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {item.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>

                {/* Build Time Badge */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-muted-foreground font-medium">Built in ~20 minutes</span>
                </div>
              </div>

              {/* Animated Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-colors duration-300" />
            </div>
          </motion.a>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mt-12"
      >
        <motion.a
          href="https://a4a-a.vercel.app/alpha/cost-calculator"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-full font-medium transition-colors duration-200"
        >
          Start Your Project
          <ArrowUpRight className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
  )
}
