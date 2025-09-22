import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Get Your Free Estimate</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ready to transform your space? Contact us today for a free consultation and estimate.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-slate-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-700 font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2">Project Type</label>
                <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                  <option>Select a service</option>
                  <option>Kitchen Renovation</option>
                  <option>Bathroom Remodel</option>
                  <option>Interior Reconstruction</option>
                  <option>Space Redesign</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-medium mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Get in Touch</h3>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">Phone</h4>
                  <p className="text-slate-600">(555) 123-4567</p>
                  <p className="text-slate-600">(555) 987-6543</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">Email</h4>
                  <p className="text-slate-600">info@buildpro.com</p>
                  <p className="text-slate-600">estimates@buildpro.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">Address</h4>
                  <p className="text-slate-600">123 Construction Ave</p>
                  <p className="text-slate-600">Building City, BC 12345</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">Business Hours</h4>
                  <p className="text-slate-600">Monday - Friday: 7:00 AM - 6:00 PM</p>
                  <p className="text-slate-600">Saturday: 8:00 AM - 4:00 PM</p>
                  <p className="text-slate-600">Sunday: Emergency calls only</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-orange-50 rounded-xl">
              <h4 className="font-bold text-slate-800 mb-3">Why Choose Us?</h4>
              <ul className="space-y-2 text-slate-600">
                <li>• Free estimates and consultations</li>
                <li>• Licensed and fully insured</li>
                <li>• 15+ years of experience</li>
                <li>• Quality workmanship guarantee</li>
                <li>• Competitive pricing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
