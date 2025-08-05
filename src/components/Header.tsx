"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, User } from "lucide-react"
import Image from "next/image"

const navigationItems = [
  { name: "Home", href: "#" },
  {
    name: "Dashboard",
    href: "#",
    hasDropdown: true,
    items: [
      { name: "Student Portal", href: "#" },
      { name: "Course Progress", href: "#" },
      { name: "Assignments", href: "#" },
      { name: "Certificates", href: "#" },
    ],
  },
  { name: "Placements", href: "#" },
  {
    name: "Courses",
    href: "#",
    hasDropdown: true,
    items: [
      { name: "Data Science Complete", href: "#" },
      { name: "Generative AI & LLM", href: "#" },
      { name: "Data Analytics with Power BI", href: "#" },
      { name: "IBM Data Science Professional", href: "#" },
      { name: "Machine Learning", href: "#" },
      { name: "Deep Learning", href: "#" },
    ],
  },
  { name: "About Us", href: "#" },
  { name: "Blog", href: "#" },
  { name: "Contact Us", href: "#" },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2"
          >
            <Image src={'/logo.png'} alt="asquareLogo" width={100} height={100}/>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item, index) => (
              <div key={index} className="relative group">
                {item.hasDropdown ? (
                  <div className="relative">
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-pink-600 transition-colors duration-200 py-2">
                      <span className="font-medium">{item.name}</span>
                      <ChevronDown className="h-4 w-4" />
                    </button>
                    <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="py-2">
                        {item.items?.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors duration-200"
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="text-gray-700 hover:text-pink-600 transition-colors duration-200 font-medium"
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </nav>

          {/* Login Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-700 hover:text-pink-600">
              <User className="h-4 w-4 mr-2" />
              Login
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-pink-600 hover:bg-gray-100 transition-colors duration-200"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-gray-100 py-4"
          >
            <nav className="space-y-2">
              {navigationItems.map((item, index) => (
                <div key={index}>
                  <a
                    href={item.href}
                    className="block px-4 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md transition-colors duration-200 font-medium"
                  >
                    {item.name}
                  </a>
                  {item.hasDropdown && item.items && (
                    <div className="ml-4 space-y-1">
                      {item.items.map((subItem, subIndex) => (
                        <a
                          key={subIndex}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-gray-600 hover:text-pink-600 hover:bg-pink-50 rounded-md transition-colors duration-200"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-gray-100">
                <Button variant="ghost" className="w-full justify-start text-gray-700 hover:text-pink-600">
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  )
}
