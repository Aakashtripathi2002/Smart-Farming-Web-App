import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Contact Us
          </h1>
          <p className="text-gray-600">
            We're here to help! Reach out to us with any questions or concerns
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="md:col-span-1 space-y-6">
            {/* Contact Cards */}
            <ContactInfoCard
              icon={<Phone className="h-6 w-6" />}
              title="Phone Support"
              info="1800-XXX-XXXX"
              description="Mon-Sat, 9 AM - 6 PM"
            />
            
            <ContactInfoCard
              icon={<Mail className="h-6 w-6" />}
              title="Email Support"
              info="support@krishimitra.in"
              description="We'll respond within 24 hours"
            />
            
            <ContactInfoCard
              icon={<MapPin className="h-6 w-6" />}
              title="Office Address"
              info="Madhya Pradesh, India"
              description="Visit us during business hours"
            />

            {/* Quick Links */}
            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="font-semibold text-[#2E7D32] mb-3">Quick Help</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <a href="/schemes" className="hover:text-[#2E7D32] transition-colors">
                    → Government Schemes
                  </a>
                </li>
                <li>
                  <a href="/crops" className="hover:text-[#2E7D32] transition-colors">
                    → Crop Information
                  </a>
                </li>
                <li>
                  <a href="/weather" className="hover:text-[#2E7D32] transition-colors">
                    → Weather Updates
                  </a>
                </li>
                <li>
                  <a href="/market" className="hover:text-[#2E7D32] transition-colors">
                    → Market Prices
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-900 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-green-700">
                    Thank you for contacting us. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all"
                      placeholder="Enter your name"
                    />
                  </div>

                  {/* Email and Phone */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="crop">Crop Information</option>
                      <option value="scheme">Government Schemes</option>
                      <option value="technical">Technical Support</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-transparent transition-all resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#2E7D32] text-white py-3 rounded-lg hover:bg-[#1b5e20] transition-colors flex items-center justify-center gap-2 font-semibold shadow-lg shadow-green-200"
                  >
                    <Send className="h-5 w-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <FAQItem
              question="How do I apply for government schemes?"
              answer="Visit the Schemes page to view available schemes. Each scheme has detailed eligibility criteria and application instructions."
            />
            <FAQItem
              question="Is the weather data real-time?"
              answer="Yes, weather data is fetched in real-time from OpenWeather API. Configure your API key for live updates."
            />
            <FAQItem
              question="How accurate are crop recommendations?"
              answer="Our recommendations are based on scientific agricultural data considering soil type, season, and water availability."
            />
            <FAQItem
              question="Can I access market prices offline?"
              answer="Market prices are currently available online only. We're working on offline features for future updates."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface ContactInfoCardProps {
  icon: React.ReactNode;
  title: string;
  info: string;
  description: string;
}

function ContactInfoCard({ icon, title, info, description }: ContactInfoCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="bg-green-50 text-[#2E7D32] rounded-lg p-3 inline-block mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-[#2E7D32] font-medium mb-1">{info}</p>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-2">{question}</h3>
      <p className="text-gray-600 text-sm">{answer}</p>
    </div>
  );
}
