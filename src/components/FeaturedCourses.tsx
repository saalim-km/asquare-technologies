"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, BookOpen } from "lucide-react"

const courses = [
  {
    title: "Generative AI & LLM Mastery",
    description: "Master the latest in AI technology including ChatGPT, GPT-4, and custom LLM development.",
    duration: "6 months",
    students: "500+",
    rating: 4.9,
    level: "Advanced",
    image: "https://k21academy.com/wp-content/uploads/2025/02/Generative-AI-Lab.png",
    features: ["OpenAI API", "LangChain", "Vector Databases", "Fine-tuning"],
  },
  {
    title: "Data Science Complete Program",
    description: "Comprehensive data science program covering Python, ML, Deep Learning, and real-world projects.",
    duration: "8 months",
    students: "1200+",
    rating: 4.8,
    level: "Beginner to Advanced",
    image: "https://nearlearn.com/public/images/data-science-python-course-in-bangalore.jpg",
    features: ["Python", "Machine Learning", "Deep Learning", "Projects"],
  },
  {
    title: "Data Analytics with Power BI",
    description: "Learn data visualization, business intelligence, and advanced analytics with industry tools.",
    duration: "4 months",
    students: "800+",
    rating: 4.7,
    level: "Intermediate",
    image: "https://techcompreviews.in/wp-content/uploads/2024/10/Power-BI.jpg",
    features: ["Power BI", "SQL", "Excel", "Tableau"],
  },
  {
    title: "IBM Data Science Professional",
    description: "IBM certified program covering cloud computing, Watson AI, and enterprise data solutions.",
    duration: "5 months",
    students: "600+",
    rating: 4.8,
    level: "Professional",
    image: "https://blog.pwskills.com/wp-content/uploads/2025/05/ibm-data-science-professional-certificate.jpg",
    features: ["IBM Watson", "Cloud Computing", "Jupyter", "Certification"],
  },
]

export default function FeaturedCourses() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Featured Courses</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-leading programs designed to transform your career in data science and AI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90">
                      {course.level}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">{course.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {course.students}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {course.rating}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {course.features.map((feature, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Enroll Now
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
