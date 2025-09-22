import { Home, Wrench, Paintbrush, Hammer, Building, Zap } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Interior Reconstruction",
    description: "Complete interior renovations including walls, flooring, and structural modifications.",
    features: ["Wall removal & construction", "Flooring installation", "Ceiling work", "Structural repairs"],
  },
  {
    icon: Paintbrush,
    title: "Space Redesign",
    description: "Transform your space with modern design and functional layouts.",
    features: ["Space planning", "Design consultation", "Custom solutions", "3D visualization"],
  },
  {
    icon: Wrench,
    title: "Kitchen Remodeling",
    description: "Complete kitchen renovations from concept to completion.",
    features: ["Cabinet installation", "Countertop work", "Plumbing & electrical", "Custom storage"],
  },
  {
    icon: Building,
    title: "Bathroom Renovation",
    description: "Modern bathroom designs with quality fixtures and finishes.",
    features: ["Tile work", "Fixture installation", "Waterproofing", "Accessibility features"],
  },
  {
    icon: Zap,
    title: "Electrical & Plumbing",
    description: "Professional electrical and plumbing services for all renovation needs.",
    features: ["Wiring updates", "Lighting installation", "Pipe replacement", "Fixture upgrades"],
  },
  {
    icon: Hammer,
    title: "Custom Carpentry",
    description: "Bespoke carpentry work including built-ins and custom furniture.",
    features: ["Built-in storage", "Custom shelving", "Trim work", "Furniture repair"],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Services</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We offer comprehensive reconstruction and interior renovation services to transform your space into
            something extraordinary.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-slate-50 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-2 text-slate-600">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
