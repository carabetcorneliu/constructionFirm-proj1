import { ArrowRight, CheckCircle } from "lucide-react"

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 mb-6 leading-tight">
              Transform Your
              <span className="text-orange-500 block">Interior Spaces</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Expert reconstruction and interior renovation services. We specialize in transforming residential and
              commercial spaces with precision, quality, and attention to detail.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2">
                <span>Get Free Estimate</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-colors">
                View Our Work
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-slate-600">Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-slate-600">15+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-slate-600">100% Satisfaction</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/modern-interior-renovation-construction-work-in-pr.jpg"
              alt="Interior renovation in progress"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-orange-500">500+</div>
              <div className="text-slate-600">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
