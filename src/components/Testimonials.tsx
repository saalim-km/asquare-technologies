"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Data Scientist at UST Global",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjXqQVCWPDLZjomOqOfdoTBBsMkJYaBkzxHKyG53MQ8DwCKfNZXv9A=w40-h40-c-rp-mo-br100",
    content:
      "ASquare Technologies completely transformed my career. The hands-on approach and industry-relevant curriculum helped me land my dream job at UST Global with a 180% salary hike.",
    rating: 5,
    course: "Data Science Complete Program",
  },
  {
    name: "Arun kumar",
    role: "Business Analyst at Pearlsoft Technologies",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjVc8mi_BNE5BjHRfbi6VUmolCplhcAUBvrgDdmuhmSdiOyOOukC=w40-h40-c-rp-mo-br100",
    content:
      "The placement support was incredible. From resume building to interview preparation, they guided me throughout. Highly recommend ASquare Technologies!",
    rating: 5,
    course: "Data Analytics with Power BI",
  },
  {
    name: "Arjun Nair",
    role: "Data Engineer at Mari Apps",
    image: "https://lh3.googleusercontent.com/a-/ALV-UjX4ysBSJY66fxYb-UvNB9j7fmFloyYrrWasiixxlRjTNabpr6Dc=w40-h40-c-rp-mo-br100",
    content:
      "Best decision I made for my career. The practical projects and mentorship helped me transition from a non-tech background to a successful data engineer role.",
    rating: 5,
    course: "IBM Data Science Professional",
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our successful students who have transformed their careers with ASquare Technologies
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-white shadow-xl border-0">
                <CardContent className="p-8 md:p-12">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-shrink-0">
                      <img
                        src={testimonials[currentIndex].image || "/placeholder.svg"}
                        alt={testimonials[currentIndex].name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                      />
                    </div>

                    <div className="flex-1 text-center md:text-left">
                      <Quote className="h-8 w-8 text-blue-600 mb-4 mx-auto md:mx-0" />
                      <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed italic">
                        "{testimonials[currentIndex].content}"
                      </p>

                      <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-gray-900">{testimonials[currentIndex].name}</h4>
                        <p className="text-blue-600 font-semibold">{testimonials[currentIndex].role}</p>
                        <p className="text-sm text-gray-500 mt-1">Course: {testimonials[currentIndex].course}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="h-6 w-6 text-gray-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="h-6 w-6 text-gray-600" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
