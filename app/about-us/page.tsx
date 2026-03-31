import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Phone } from "lucide-react"
import { TestimonialCard } from "@/components/testimonial-card"
import { CaseReviewForm } from "@/components/case-review-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Liability Accepted",
  description: "Learn about Liability Accepted, our mission, values, and the team fighting for your rights.",
}

export default function AboutUs() {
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
            <Link href="/about-us" className="text-sm font-medium text-primary transition-colors duration-200">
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
        <section className="py-16 md:py-24 bg-blue-600 text-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center animate-slide-in-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Fighting for the Injured. Winning for You.
              </h1>
              <p className="text-lg md:text-xl mb-8">
                Your case isn't just another file—it's your future. We fight relentlessly to get you the justice you
                deserve.
              </p>
              <Button size="lg" variant="secondary" className="text-blue-600 text-base btn-hover-effect">
                Get a Free Case Review
              </Button>
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-in-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Who We Are</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Liability Accepted is powered by Sang Injury Law, a firm built to help injury victims get the
                  compensation they deserve. With over 15 years of winning personal injury cases, we've recovered
                  millions for our clients.
                </p>
                <p className="text-lg text-gray-600">
                  Our team of experienced attorneys understands the physical, emotional, and financial toll that
                  injuries can take on victims and their families. That's why we're committed to providing
                  compassionate, accessible legal representation to help you navigate this challenging time.
                </p>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg animate-slide-in-right">
                <Image
                  src="/placeholder.svg?height=800&width=600"
                  alt="Our law firm office"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission & Values */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Mission & Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We're guided by a set of core principles that put your needs first.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="card-hover-effect animate-fade-in delay-100">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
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
                      className="h-8 w-8 text-blue-600"
                    >
                      <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Justice First</h3>
                  <p className="text-gray-600">
                    We put your rights above all else. Our commitment to justice drives everything we do, ensuring you
                    receive fair compensation.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover-effect animate-fade-in delay-200">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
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
                      className="h-8 w-8 text-blue-600"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 8v4l3 3"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">No Fees Unless You Win</h3>
                  <p className="text-gray-600">
                    We cover all costs upfront. You don't pay a penny unless we secure compensation for you. Our success
                    is tied to yours.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover-effect animate-fade-in delay-300">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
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
                      className="h-8 w-8 text-blue-600"
                    >
                      <path d="M18 8a6 6 0 0 0-6-6 6 6 0 0 0-6 6c0 7 6 13 6 13s6-6 6-13Z"></path>
                      <circle cx="12" cy="8" r="2"></circle>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Accessible & Compassionate</h3>
                  <p className="text-gray-600">
                    24/7 availability, 18 locations nationwide. We're always here when you need us, providing
                    compassionate support throughout your case.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Meet Our Team */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Meet Our Team</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our experienced attorneys are dedicated to fighting for your rights and securing the compensation you
                deserve.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Attorney 1 */}
              <Card className="card-hover-effect animate-fade-in delay-100">
                <CardContent className="pt-6 text-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                    <Image
                      src="/placeholder.svg?height=300&width=300"
                      alt="Attorney John Doe"
                      width={128}
                      height={128}
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">John Doe, Esq.</h3>
                  <p className="text-blue-600 font-medium mb-3">Managing Partner</p>
                  <p className="text-gray-600 mb-4">
                    Over 20 years of experience in personal injury law. Recovered over $50M for clients.
                  </p>
                  <div className="flex justify-center space-x-3">
                    <Link href="#" className="text-gray-400 hover:text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect width="4" height="12" x="2" y="9"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </Link>
                    <Link href="#" className="text-gray-400 hover:text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                      </svg>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Attorney 2 */}
              <Card className="card-hover-effect animate-fade-in delay-200">
                <CardContent className="pt-6 text-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                    <Image
                      src="/placeholder.svg?height=300&width=300"
                      alt="Attorney Jane Smith"
                      width={128}
                      height={128}
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Jane Smith, Esq.</h3>
                  <p className="text-blue-600 font-medium mb-3">Senior Partner</p>
                  <p className="text-gray-600 mb-4">
                    Specializes in catastrophic injuries. Former insurance defense attorney with insider knowledge.
                  </p>
                  <div className="flex justify-center space-x-3">
                    <Link href="#" className="text-gray-400 hover:text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect width="4" height="12" x="2" y="9"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </Link>
                    <Link href="#" className="text-gray-400 hover:text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                      </svg>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Attorney 3 */}
              <Card className="card-hover-effect animate-fade-in delay-300">
                <CardContent className="pt-6 text-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                    <Image
                      src="/placeholder.svg?height=300&width=300"
                      alt="Attorney Michael Johnson"
                      width={128}
                      height={128}
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">Michael Johnson, Esq.</h3>
                  <p className="text-blue-600 font-medium mb-3">Trial Attorney</p>
                  <p className="text-gray-600 mb-4">
                    Award-winning litigator with 15+ years of courtroom experience. 98% success rate at trial.
                  </p>
                  <div className="flex justify-center space-x-3">
                    <Link href="#" className="text-gray-400 hover:text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect width="4" height="12" x="2" y="9"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </Link>
                    <Link href="#" className="text-gray-400 hover:text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                      </svg>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Why Choose Us?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We offer unique advantages that set us apart from other personal injury firms.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm animate-fade-in delay-100">
                <div className="flex items-start mb-4">
                  <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold mb-2">18 Locations Across the U.S.</h3>
                    <p className="text-gray-600">
                      Help wherever you need it, with offices conveniently located nationwide.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm animate-fade-in delay-200">
                <div className="flex items-start mb-4">
                  <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold mb-2">No Fees Unless We Win</h3>
                    <p className="text-gray-600">
                      Zero risk, only results. You don't pay unless we secure compensation for you.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm animate-fade-in delay-300">
                <div className="flex items-start mb-4">
                  <CheckCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold mb-2">Available 24/7</h3>
                    <p className="text-gray-600">
                      Call, chat, or visit anytime. We're always here when you need us most.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Testimonials */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Client Testimonials</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Don't just take our word for it. Here's what our clients have to say about working with us.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <TestimonialCard
                quote="They handled my case like pros and got me the settlement I deserved. 10/10 recommend!"
                author="Michael S."
                settlement="$500K Settlement"
              />
              <TestimonialCard
                quote="I didn't know what to do after my accident, but Liability Accepted made the process easy and stress-free!"
                author="Jennifer T."
                settlement="$200K Settlement"
              />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">Ready to Get the Compensation You Deserve?</h2>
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

