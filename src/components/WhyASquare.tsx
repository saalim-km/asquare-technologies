"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Briefcase, Clock, Target, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Industry Expert Trainers",
    description: "Learn from professionals with 10+ years of experience in top tech companies",
  },
  {
    icon: Users,
    title: "Small Batch Size",
    description: "Maximum 15 students per batch ensuring personalized attention and better learning",
  },
  {
    icon: Briefcase,
    title: "100% Placement Support",
    description: "Dedicated placement team with tie-ups with 200+ companies for guaranteed job assistance",
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description: "Weekend and weekday batches available with both online and offline modes",
  },
  {
    icon: Target,
    title: "Hands-on Projects",
    description: "Work on 15+ real-world projects to build a strong portfolio for interviews",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Average salary hike of 150% for our students after course completion",
  },
]

export default function WhyASquare() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose ASquare Technologies?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing the best learning experience and ensuring your success in the data science
            field
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
                <CardContent className="p-8 text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6"
                  >
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Career?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join over 3000+ successful students who have advanced their careers with ASquare Technologies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Book Free Demo Class
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Download Brochure
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
