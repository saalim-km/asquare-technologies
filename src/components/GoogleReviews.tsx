"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ThumbsUp, MessageCircle } from "lucide-react"

const reviews = [
  {
    name: "Anitha Krishnan",
    rating: 5,
    date: "2 weeks ago",
    review:
      "Excellent training institute! The faculty is very knowledgeable and supportive. Got placed in a good company after completing the data science course.",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjXqQVCWPDLZjomOqOfdoTBBsMkJYaBkzxHKyG53MQ8DwCKfNZXv9A=w40-h40-c-rp-mo-br100",
  },
  {
    name: "Thashfeera n",
    rating: 5,
    date: "1 month ago",
    review:
      "Best place to learn data science in Kerala. The practical approach and real-world projects helped me understand concepts better. Highly recommended!",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjXlFVshBngswOj7ngI--MLRp9JVRpv1YPFrkwgzttCxWFQlwl_0=w40-h40-c-rp-mo-br100",
  },
  {
    name: "Vaishak Ajay",
    rating: 5,
    date: "3 weeks ago",
    review:
      "Amazing experience! The trainers are industry experts and the course content is up-to-date. The placement assistance is also very good.",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjVc8mi_BNE5BjHRfbi6VUmolCplhcAUBvrgDdmuhmSdiOyOOukC=w40-h40-c-rp-mo-br100",
  },
  {
    name: "Arun Kumar",
    rating: 5,
    date: "1 week ago",
    review:
      "Joined the GenAI course and it exceeded my expectations. The hands-on training and project-based learning approach is fantastic.",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjX4ysBSJY66fxYb-UvNB9j7fmFloyYrrWasiixxlRjTNabpr6Dc=w40-h40-c-rp-mo-br100",
  },
]

export default function GoogleReviews() {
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
          <div className="flex items-center justify-center gap-4 mb-6">
            <img src="https://cdn.trustindex.io/assets/platform/Google/logo.svg" alt="Google" className="h-12" />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-2xl font-bold text-gray-900">4.9</span>
              </div>
              <p className="text-gray-600">Based on 150+ Google Reviews</p>
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Our Students Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Real reviews from real students on Google</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={review.avatar || "/placeholder.svg"}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{review.name}</h4>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-4">{review.review}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                      <ThumbsUp className="h-4 w-4" />
                      Helpful
                    </button>
                    <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      Reply
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            <img src="https://cdn.trustindex.io/assets/platform/Google/logo.svg" alt="Google" className="h-10 w-" />
            View All Google Reviews
          </button>
        </motion.div>
      </div>
    </section>
  )
}
