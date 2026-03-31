import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Car, Truck, Bike, PersonStanding, HardHat, UserX, Stethoscope, Building, Phone } from "lucide-react"
import { CaseReviewForm } from "@/components/case-review-form"
import { FaqAccordion } from "@/components/faq-accordion"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Practice Areas | Liability Accepted",
  description: "Explore our practice areas including car accidents, truck accidents, medical malpractice, and more.",
}

export default function PracticeAreas() {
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
            <Link href="/practice-areas" className="text-sm font-medium text-primary transition-colors duration-200">
              Practice Area
            </Link>
            <Link href="/contact-us" className="text-sm font-medium hover:text-primary transition-colors duration-200">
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
                We Win Cases. You Win Justice.
              </h1>
              <p className="text-lg md:text-xl mb-8">
                From car accidents to medical malpractice, our team is ready to fight for you.
              </p>
              <Button size="lg" variant="secondary" className="text-blue-600 text-base btn-hover-effect">
                See If You Have a Case
              </Button>
            </div>
          </div>
        </section>

        {/* Practice Areas */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Practice Areas</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our experienced team specializes in a wide range of personal injury cases.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="animate-fade-in delay-100">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <Car className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Car Accidents</h3>
                    <p className="text-gray-600 mb-4">
                      Injured in a crash? We'll get you maximum compensation for medical bills, lost wages, and pain and
                      suffering.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="animate-fade-in delay-200">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <Truck className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Truck Accidents</h3>
                    <p className="text-gray-600 mb-4">
                      Holding trucking companies accountable for negligence. We handle complex commercial vehicle cases.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="animate-fade-in delay-300">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <Bike className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Motorcycle Accidents</h3>
                    <p className="text-gray-600 mb-4">
                      Defending riders' rights. We understand the unique challenges motorcycle accident victims face.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="animate-fade-in delay-100">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <PersonStanding className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Slip & Fall Injuries</h3>
                    <p className="text-gray-600 mb-4">
                      Property owners must be held liable. We'll prove negligence and secure compensation for your
                      injuries.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="animate-fade-in delay-200">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <Stethoscope className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Medical Malpractice</h3>
                    <p className="text-gray-600 mb-4">
                      Fighting for victims of medical negligence. We hold healthcare providers accountable for errors.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="animate-fade-in delay-300">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <HardHat className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Workplace Injuries</h3>
                    <p className="text-gray-600 mb-4">
                      Beyond workers' compensation, you may be entitled to additional damages for workplace injuries.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="animate-fade-in delay-100">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <UserX className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Wrongful Death</h3>
                    <p className="text-gray-600 mb-4">
                      We help families seek justice and compensation after losing a loved one due to negligence.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="animate-fade-in delay-200">
                <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <Building className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Premises Liability</h3>
                    <p className="text-gray-600 mb-4">
                      Injured on someone else's property? We'll help you hold property owners responsible.
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
                    >
                      Learn More{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div className="md:col-span-2 lg:col-span-1 animate-fade-in delay-300">
                <Card className="h-full bg-blue-50 border-blue-200 hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-10 w-10 text-blue-600"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 16v-4"></path>
                        <path d="M12 8h.01"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Not Sure If You Have a Case?</h3>
                    <p className="text-gray-600 mb-4">
                      Contact us for a free consultation. Our experienced attorneys will evaluate your situation and
                      help determine your legal options.
                    </p>
                    <Button className="bg-blue-600 hover:bg-blue-700 transition-all duration-200 hover:scale-105">
                      Get a Free Consultation
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Case Results */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Featured Case Results</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our track record speaks for itself. Here are some of our recent victories.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="card-hover-effect animate-fade-in delay-100">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">$1.2M</div>
                  <h3 className="text-xl font-bold mb-2">Slip & Fall Settlement</h3>
                  <p className="text-gray-600">
                    Client suffered serious back injuries after falling in a grocery store. We proved negligent
                    maintenance.
                  </p>
                  <div className="mt-4 text-sm text-gray-500">2023</div>
                </CardContent>
              </Card>

              <Card className="card-hover-effect animate-fade-in delay-200">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">$850K</div>
                  <h3 className="text-xl font-bold mb-2">Car Accident Verdict</h3>
                  <p className="text-gray-600">
                    Client sustained multiple fractures when hit by a distracted driver. Insurance initially offered
                    only $50K.
                  </p>
                  <div className="mt-4 text-sm text-gray-500">2022</div>
                </CardContent>
              </Card>

              <Card className="card-hover-effect animate-fade-in delay-300">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">$500K</div>
                  <h3 className="text-xl font-bold mb-2">Workplace Injury Compensation</h3>
                  <p className="text-gray-600">
                    Construction worker injured due to unsafe conditions. We secured compensation beyond workers' comp
                    benefits.
                  </p>
                  <div className="mt-4 text-sm text-gray-500">2021</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Frequently Asked Questions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Get answers to common questions about our services and process.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">Don't Wait—Your Compensation Starts Here!</h2>
                <p className="text-xl">
                  Our team is standing by to evaluate your case and help you understand your options. The consultation
                  is free, and you pay nothing unless we win.
                </p>
                <div className="flex items-center gap-4">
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

              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Start Your Free Case Review</h3>
                <CaseReviewForm />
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

