import { Award, Users, Clock, Shield } from "lucide-react"

const stats = [
  { icon: Award, number: "15+", label: "Years Experience" },
  { icon: Users, number: "500+", label: "Happy Clients" },
  { icon: Clock, number: "1000+", label: "Projects Completed" },
  { icon: Shield, number: "100%", label: "Licensed & Insured" },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">Why Choose BuildPro for Your Renovation?</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              With over 15 years of experience in interior reconstruction and space renovation, we've built a reputation
              for delivering exceptional quality and customer satisfaction. Our team of skilled professionals is
              dedicated to transforming your vision into reality.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Award className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-2">Expert Craftsmanship</h3>
                  <p className="text-slate-600">
                    Our skilled team delivers precision work with attention to every detail.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Clock className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-2">On-Time Delivery</h3>
                  <p className="text-slate-600">We respect your time and complete projects within agreed timelines.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Shield className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-2">Quality Guarantee</h3>
                  <p className="text-slate-600">All our work comes with comprehensive warranties and guarantees.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/professional-construction-team-working-on-interior.jpg"
              alt="Professional construction team"
              className="rounded-2xl shadow-xl"
            />

            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div className="text-2xl font-bold text-slate-800">{stat.number}</div>
                  <div className="text-slate-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
