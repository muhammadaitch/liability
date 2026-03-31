import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MessageSquare, MapPin } from "lucide-react"
import { CaseReviewForm } from "@/components/case-review-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Liability Accepted",
  description: "Get in touch with Liability Accepted for a free consultation about your personal injury case.",
}

export default function ContactUs() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-white">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <Image src="/logo.svg" alt="Liability Accepted Logo" width={180} height={40} className="h-10 w-auto" />
            </Link>
            <span className="text-xs text-muted-foreground">Powered by Sang Injury Law</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="/about-us" className="text-sm font-medium hover:text-primary transition-colors duration-200">
              About Us
            </Link>
            <Link
              href="/practice-areas"
              className="text-sm font-medium hover:text-primary transition-colors duration-200"
            >
              Practice Area
            </Link>
            <Link href="/contact-us" className="text-sm font-medium text-primary transition-colors duration-200">
              Contact Us
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="tel:1-800-123-4567" className="hidden md:flex items-center gap-2 text-sm font-medium">
              <Phone className="h-4 w-4" />
              1-800-123-4567
            </Link>
            <Button className="transition-all duration-200 hover:scale-105">Free Case Review</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-blue-600 text-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center animate-slide-in-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Need Help? We're One Call Away.
              </h1>
              <p className="text-lg md:text-xl mb-8">
                Get a free consultation and let's start fighting for your case today.
              </p>
              <Button size="lg" variant="secondary" className="text-blue-600 text-base btn-hover-effect">
                Get a Free Case Review
              </Button>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="animate-slide-in-left">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">Get In Touch</h2>
                <p className="text-lg text-gray-600 mb-8">
                  Fill out the form below and one of our attorneys will contact you promptly to discuss your case.
                </p>

                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Additional Contact Options</h3>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <Phone className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium">Call Us</h4>
                        <p className="text-gray-600">1-800-123-4567</p>
                        <p className="text-sm text-gray-500">Available 24/7</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Mail className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium">Email Us</h4>
                        <p className="text-gray-600">info@liabilityaccepted.com</p>
                        <p className="text-sm text-gray-500">We respond within 24 hours</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <MessageSquare className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium">Live Chat</h4>
                        <p className="text-gray-600">Start a conversation now</p>
                        <p className="text-sm text-gray-500">Chat with our legal team</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Need Legal Help Today?</h3>
                  <p className="text-gray-600 mb-4">
                    Don't wait to get the legal representation you deserve. Contact us now for a free consultation.
                  </p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-200 hover:scale-105">
                    Call Now: 1-800-123-4567
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg animate-slide-in-right">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Start Your Free Case Review</h3>
                <CaseReviewForm />
              </div>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Office Locations</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                With 18 locations nationwide, we're always close by when you need us.
              </p>
            </div>

            <div className="mb-12 rounded-lg overflow-hidden shadow-lg h-[400px] relative animate-fade-in">
              {/* This would be replaced with an actual map component in production */}
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600">Interactive Map Would Be Displayed Here</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="card-hover-effect animate-fade-in delay-100">
                <CardContent className="pt-6">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">New York, NY</h3>
                      <p className="text-gray-600">123 Main Street</p>
                      <p className="text-gray-600">New York, NY 10001</p>
                      <p className="text-gray-600 mt-2">(212) 555-0100</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-hover-effect animate-fade-in delay-200">
                <CardContent className="pt-6">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">Los Angeles, CA</h3>
                      <p className="text-gray-600">456 Elm Avenue</p>
                      <p className="text-gray-600">Los Angeles, CA 90001</p>
                      <p className="text-gray-600 mt-2">(310) 555-0200</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-hover-effect animate-fade-in delay-300">
                <CardContent className="pt-6">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold mb-1">Chicago, IL</h3>
                      <p className="text-gray-600">789 Oak Street</p>
                      <p className="text-gray-600">Chicago, IL 60601</p>
                      <p className="text-gray-600 mt-2">(312) 555-0300</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <Button variant="outline" className="transition-all duration-200 hover:scale-105">
                View All 18 Locations
              </Button>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get the Compensation You Deserve?</h2>
              <p className="text-xl mb-8">
                Our team is standing by to evaluate your case and help you understand your options. The consultation is
                free, and you pay nothing unless we win.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-blue-600 text-base transition-all duration-200 hover:scale-105 hover:shadow-lg"
                >
                  Get a Free Case Review
                </Button>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  <span className="text-lg font-bold">1-800-123-4567</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Image
                src="/logo-white.svg"
                alt="Liability Accepted Logo"
                width={180}
                height={40}
                className="h-10 w-auto mb-4"
              />
              <p className="text-gray-400">
                We're dedicated to helping victims of personal injury accidents get the compensation they deserve.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about-us" className="text-gray-400 hover:text-white transition-colors duration-200">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/practice-areas"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    Practice Area
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Cases We Handle</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/practice-areas" className="text-gray-400 hover:text-white">
                    Car Accidents
                  </Link>
                </li>
                <li>
                  <Link href="/practice-areas" className="text-gray-400 hover:text-white">
                    Truck Accidents
                  </Link>
                </li>
                <li>
                  <Link href="/practice-areas" className="text-gray-400 hover:text-white">
                    Motorcycle Accidents
                  </Link>
                </li>
                <li>
                  <Link href="/practice-areas" className="text-gray-400 hover:text-white">
                    Slip & Fall Injuries
                  </Link>
                </li>
                <li>
                  <Link href="/practice-areas" className="text-gray-400 hover:text-white">
                    Workplace Injuries
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <address className="not-italic text-gray-400">
                <p>123 Legal Street</p>
                <p>Los Angeles, CA 90001</p>
                <p className="mt-2">Phone: 1-800-123-4567</p>
                <p>Email: info@liabilityaccepted.com</p>
              </address>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>
              &copy; {new Date().getFullYear()} Liability Accepted. All rights reserved. Powered by Sang Injury Law.
            </p>
            <p className="mt-2 text-sm">
              <Link href="#" className="hover:text-gray-400">
                Privacy Policy
              </Link>{" "}
              |
              <Link href="#" className="hover:text-gray-400 ml-2">
                Terms of Service
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

