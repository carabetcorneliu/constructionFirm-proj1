"use client"

import { useState } from "react"

const projects = [
  {
    id: 1,
    title: "Modern Kitchen Renovation",
    category: "Kitchen",
    image: "/images/renovation-service.png",
    description: "Complete kitchen transformation with custom cabinets and modern appliances.",
  },
  {
    id: 2,
    title: "Luxury Bathroom Remodel",
    category: "Bathroom",
    image: "/luxury-bathroom-renovation-with-modern-fixtures.jpg",
    description: "Spa-like bathroom renovation with premium fixtures and finishes.",
  },
  {
    id: 3,
    title: "Open Concept Living Space",
    category: "Living Room",
    image: "/open-concept-living-room-renovation-interior-desig.jpg",
    description: "Wall removal and space redesign to create an open, modern living area.",
  },
  {
    id: 4,
    title: "Home Office Conversion",
    category: "Office",
    image: "/home-office-renovation-interior-workspace-design.jpg",
    description: "Converted spare room into a functional and stylish home office.",
  },
  {
    id: 5,
    title: "Master Bedroom Suite",
    category: "Bedroom",
    image: "/master-bedroom-renovation-interior-design-modern.jpg",
    description: "Complete bedroom renovation with custom built-ins and lighting.",
  },
  {
    id: 6,
    title: "Basement Finishing",
    category: "Basement",
    image: "/finished-basement-renovation-entertainment-room.jpg",
    description: "Transformed unfinished basement into entertainment and recreation space.",
  },
]

const categories = ["All", "Kitchen", "Bathroom", "Living Room", "Office", "Bedroom", "Basement"]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [currentSlide, setCurrentSlide] = useState(0)

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % filteredProjects.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length)
  }

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Recent Projects</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Take a look at some of our recent interior reconstruction and renovation projects.
          </p>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category)
                  setCurrentSlide(0)
                }}
                className={`px-6 py-2 rounded-full transition-colors ${
                  activeCategory === category
                    ? "bg-orange-500 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project showcase */}
        <div className="relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm opacity-90">{project.description}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm">{project.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}
