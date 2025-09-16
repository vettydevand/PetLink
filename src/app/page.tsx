import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PawPrint, CalendarDays, Stethoscope, Users } from "lucide-react"
import { Logo } from "@/components/logo"
import { placeholderImages } from "@/lib/data"

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === "hero")!;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative w-full py-24 md:py-32 lg:py-40 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight text-primary-foreground">
                Streamline Your Vet Practice with PetLink
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80">
                Effortless appointment booking, seamless client communication, and intelligent practice management. All in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-secondary">
                  Book a Demo
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-full w-full rounded-xl overflow-hidden shadow-2xl">
               <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Why PetLink?</h2>
              <p className="mt-4 text-lg text-muted-foreground">A better experience for you and your clients.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="bg-card text-card-foreground transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-2xl">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <CalendarDays className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline">Easy Booking</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Clients can book appointments 24/7 from any device, reducing phone calls and administrative work.</p>
                </CardContent>
              </Card>

              <Card className="bg-card text-card-foreground transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-2xl">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Stethoscope className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline">Vet Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Manage your schedule, review appointment details, and approve requests with a simple, intuitive dashboard.</p>
                </CardContent>
              </Card>

              <Card className="bg-card text-card-foreground transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-2xl">
                <CardHeader className="flex flex-row items-center gap-4">
                   <div className="bg-primary/10 p-3 rounded-full">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline">Admin Control</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Oversee all clinic operations, manage staff and client accounts, and gain insights into your practice's performance.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Logo />
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} PetLink. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
