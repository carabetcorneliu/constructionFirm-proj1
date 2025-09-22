"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Homeowner",
    content:
      "BuildPro transformed our outdated kitchen into a modern masterpiece. Their attention to detail and professionalism exceeded our expectations. The project was completed on time and within budget.",
    rating: 5,
    image: "/professional-woman-headshot.png",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Business Owner",
    content:
      "We hired BuildPro for our office renovation, and they delivered exceptional results. The team was professional, clean, and minimized disruption to our business operations.",
    rating: 5,
    image: "/professional-man-headshot.png",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Homeowner",
    content:
      "The bathroom renovation was flawless. BuildPro's team was knowledgeable, respectful, and delivered exactly what we envisioned. We couldn't be happier with the results.",
    rating: 5,
    image: "/avatar-1.png",
  },
]

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our work.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <Quote className="w-12 h-12 text-orange-500 mb-6" />

            <div className="mb-8">
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                "{testimonials[currentTestimonial].content}"
              </p>

              <div className="flex items-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <img
                src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                alt={testimonials[currentTestimonial].name}
                className="w-16 h-16 rounded-full mr-4"
              />
              <div>
                <h4 className="font-bold text-slate-800">{testimonials[currentTestimonial].name}</h4>
                <p className="text-slate-600">{testimonials[currentTestimonial].role}</p>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-slate-600" />
              </button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial ? "bg-orange-500" : "bg-slate-300"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
