import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Car,
  Truck,
  Bike,
  PersonStanding,
  HardHat,
  UserX,
  CheckCircle,
  DollarSign,
  Scale,
  Clock,
  Phone,
} from "lucide-react"
import { CaseReviewForm } from "@/components/case-review-form"
import { ProcessStep } from "@/components/process-step"
import { CaseTypeCard } from "@/components/case-type-card"
import { TestimonialCard } from "@/components/testimonial-card"
import { FaqAccordion } from "@/components/faq-accordion"

export default function Home() {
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
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2 items-center">
              <div className="space-y-6 animate-slide-in-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                  Injured? Get the Compensation You Deserve—Fast & Hassle-Free!
                </h1>
                <p className="text-lg md:text-xl text-gray-600">
                  Liability Accepted helps accident victims like you secure maximum compensation with zero upfront
                  costs. Backed by Sang Injury Law, we fight for your rights while you focus on recovery.
                </p>
                <div className="pt-4">
                  <Button size="lg" className="text-base bg-blue-600 hover:bg-blue-700 btn-hover-effect">
                    Get a Free Case Review
                  </Button>
                </div>
              </div>
              <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg animate-slide-in-right">
                <Image
                  src="/lawyer-client-meeting.jpg"
                  alt="Professional lawyer providing consultation to client"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Simple Process, Maximum Results</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We've made getting compensation as simple as possible so you can focus on what matters most - your
                recovery.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <ProcessStep
                number={1}
                title="Submit Your Case"
                description="Fill out our quick form or call us for a free consultation."
              />
              <ProcessStep
                number={2}
                title="We Evaluate & Accept Liability"
                description="If your case qualifies, we take care of everything."
              />
              <ProcessStep
                number={3}
                title="Get the Compensation You Deserve"
                description="We fight aggressively for your settlement while you recover."
              />
            </div>

            <div className="mt-12 text-center">
              <Button
                size="lg"
                className="text-base bg-blue-600 hover:bg-blue-700 transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                Start Your Free Case Review
              </Button>
            </div>
          </div>
        </section>

        {/* About Us */}
        <section id="about-us" className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">About Liability Accepted</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We're committed to getting you the maximum compensation with minimal hassle.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg animate-slide-in-left">
                <Image
                  src="/placeholder.svg?height=800&width=600"
                  alt="Our legal team at work"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
              </div>

              <div className="space-y-8 animate-slide-in-right">
                <p className="text-lg text-gray-600">
                  Liability Accepted is backed by Sang Injury Law, a team of experienced attorneys dedicated to helping
                  injury victims get the compensation they deserve. We understand the challenges you face after an
                  accident, which is why we've created a simple, effective process to handle your case.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">We Accept Liability</h3>
                      <p className="text-gray-600">
                        If your case qualifies, we handle the legal battle while you focus on recovery.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                      <DollarSign className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Zero Upfront Costs</h3>
                      <p className="text-gray-600">
                        You pay nothing unless we win your case. Our fee is a percentage of your settlement.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                      <Scale className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Experienced Attorneys</h3>
                      <p className="text-gray-600">
                        Backed by Sang Injury Law's team of skilled attorneys with a proven track record of success.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                      <Clock className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Faster Settlements</h3>
                      <p className="text-gray-600">
                        We push for maximum compensation in the shortest time possible so you can move forward.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link href="/about-us">
                    <Button size="lg" className="text-base bg-blue-600 hover:bg-blue-700 btn-hover-effect">
                      Learn More About Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Area */}
        <section id="practice-area" className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Practice Areas</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our experienced team specializes in a wide range of personal injury cases.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="animate-fade-in delay-100">
                <CaseTypeCard
                  icon={<Car className="h-10 w-10 text-blue-600" />}
                  title="Car Accidents"
                  description="From minor collisions to serious crashes, we help victims get the compensation they deserve."
                />
              </div>
              <div className="animate-fade-in delay-200">
                <CaseTypeCard
                  icon={<Truck className="h-10 w-10 text-blue-600" />}
                  title="Truck Accidents"
                  description="Commercial truck accidents often result in severe injuries requiring specialized legal expertise."
                />
              </div>
              <div className="animate-fade-in delay-300">
                <CaseTypeCard
                  icon={<Bike className="h-10 w-10 text-blue-600" />}
                  title="Motorcycle Accidents"
                  description="We fight for the rights of motorcycle riders who are often severely injured in accidents."
                />
              </div>
              <div className="animate-fade-in delay-100">
                <CaseTypeCard
                  icon={<PersonStanding className="h-10 w-10 text-blue-600" />}
                  title="Slip & Fall Injuries"
                  description="Property owners must maintain safe premises. We hold them accountable when they don't."
                />
              </div>
              <div className="animate-fade-in delay-200">
                <CaseTypeCard
                  icon={<HardHat className="h-10 w-10 text-blue-600" />}
                  title="Workplace Injuries"
                  description="Beyond workers' compensation, you may be entitled to additional damages for workplace injuries."
                />
              </div>
              <div className="animate-fade-in delay-300">
                <CaseTypeCard
                  icon={<UserX className="h-10 w-10 text-blue-600" />}
                  title="Wrongful Death"
                  description="We help families seek justice and compensation after losing a loved one due to negligence."
                />
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link href="/practice-areas">
                <Button size="lg" className="text-base bg-blue-600 hover:bg-blue-700 btn-hover-effect">
                  View All Practice Areas
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">What Our Clients Say</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Don't just take our word for it. Here's what our clients have to say about working with us.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <TestimonialCard
                quote="Liability Accepted got me my settlement faster than I ever imagined. Their team handled everything while I focused on recovery!"
                author="Michael S."
                settlement="$500K Settlement"
              />
              <TestimonialCard
                quote="I didn't know what to do after my accident, but Liability Accepted made the process easy and stress-free!"
                author="Jennifer T."
                settlement="$200K Settlement"
              />
            </div>

            <div className="mt-12 text-center">
              <Button
                variant="outline"
                className="text-base transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                See More Success Stories
              </Button>
            </div>
          </div>
        </section>

        {/* Contact Us */}
        <section id="contact-us" className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Contact Us</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Get in touch with our team for a free consultation about your case.
              </p>
            </div>

            <div className="max-w-3xl mx-auto animate-fade-in">
              <FaqAccordion />
            </div>

            <div className="mt-12 text-center">
              <Link href="/contact-us">
                <Button size="lg" className="text-base bg-blue-600 hover:bg-blue-700 btn-hover-effect">
                  Contact Us Today
                </Button>
              </Link>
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

