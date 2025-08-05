"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, TrendingUp, Users, Award } from "lucide-react"

const companies = [
  { name: "UST Global", logo: "	https://tmcapital.com/wp-content/uploads/2017/11/tmc-transactions-ustlobal-logo-2-300x112.png" },
  { name: "Geojit", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f3/Geojit_logo.svg/380px-Geojit_logo.svg.png?20210803155017" },
  { name: "Pearlsoft Technologies", logo: "https://pearlsofttechnologies.com/wp-content/uploads/2022/08/Logo_pearlsoft_left-2.png" },
  { name: "Mari Apps", logo: "	https://www.mariapps.com/wp-content/uploads/MariAppsGroupLogo-_Color-768x333.png" },
  { name: "TCS", logo: "https://hiregen.com/api/company_logos/b1eca3df-900b-4d0e-90b5-a6a3a6f0337d_tcs.png" },
  { name: "Euclidz", logo: "https://images.yourstory.com/cs/images/companies/65899fafc713-Euclidztechnologiesaicompanydubaiuaeartificialintelligencecompany-1620629962844.png?fm=auto&ar=1%3A1&mode=fill&fill=solid&fill-color=fff&format=auto&w=256&q=75" },
]

const placementStats = [
  {
    icon: Users,
    number: "3000+",
    label: "Students Placed",
    description: "Successfully placed in top companies",
  },
  {
    icon: TrendingUp,
    number: "150%",
    label: "Average Salary Hike",
    description: "Career growth after course completion",
  },
  {
    icon: Building,
    number: "200+",
    label: "Partner Companies",
    description: "Strong industry connections",
  },
  {
    icon: Award,
    number: "95%",
    label: "Placement Rate",
    description: "Within 6 months of course completion",
  },
]

export default function Placements() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Placement Success</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our students are working in top companies worldwide. Join them and transform your career!
          </p>
        </motion.div>

        {/* Placement Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {placementStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4"
                  >
                    <stat.icon className="h-8 w-8 text-blue-600" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{stat.label}</h4>
                  <p className="text-sm text-gray-600">{stat.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Our Students Work At</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <img
                  src={company.logo || "/placeholder.svg"}
                  alt={company.name}
                  className="max-h-12 max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
