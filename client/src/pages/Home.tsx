import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Users, Radio, ShoppingBag, Calendar, Coffee, Music, MapPin } from "lucide-react";

const pillars = [
  {
    icon: Sparkles,
    title: "Gallery",
    description: "Films, photography, painting, digital art, and mixed media from global artists",
    href: "/gallery",
  },
  {
    icon: Users,
    title: "Practitioners",
    description: "Spiritual coaches, healers, psychics, writers, artists, and speakers",
    href: "/practitioners",
  },
  {
    icon: Radio,
    title: "Radio",
    description: "Podcasts, live shows, and cultural conversations",
    href: "/radio",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace",
    description: "Original artworks, prints, healing sessions, and commissions",
    href: "/marketplace",
  },
];

const features = [
  {
    icon: Calendar,
    title: "Events",
    description: "Moon ceremonies, dinners, workshops, and gatherings",
    href: "/events",
  },
  {
    icon: Coffee,
    title: "Coffee Shop",
    description: "Sacred spaces for connection and contemplation",
    href: "/coffee-shop",
  },
  {
    icon: Music,
    title: "Live Shows",
    description: "Performances, concerts, and cultural celebrations",
    href: "/shows",
  },
  {
    icon: MapPin,
    title: "Global Tents",
    description: "20 sanctuary locations across the world",
    href: "/tents",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container py-20 md:py-32 text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary animate-in fade-in slide-in-from-bottom-4 duration-1000">
            ENAMTILA.space
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground italic animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            House of Life
          </p>
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto animate-in fade-in duration-1000 delay-300" />
        </div>
        
        <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          A global sanctuary for spiritual practitioners, artists, and cultural catalysts.
          We are building a borderless network of creative spaces where art, healing, and
          community converge.
        </p>

        <div className="flex flex-wrap gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/community">Join the Community</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="border-primary/30 hover:border-primary">
            <Link href="/manifesto">Read Our Manifesto</Link>
          </Button>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="container py-16 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            The Four Pillars
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our ecosystem is built on four interconnected foundations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Link key={pillar.title} href={pillar.href}>
                <Card className="h-full hover:border-primary transition-all hover:scale-105 cursor-pointer bg-card/50 backdrop-blur animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${index * 100}ms` }}>
                  <CardHeader>
                    <Icon className="w-12 h-12 text-primary mb-4" />
                    <CardTitle className="text-2xl">{pillar.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {pillar.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-16 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Experience ENAMTILA
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our spaces, events, and offerings
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.title} href={feature.href}>
                <Card className="h-full hover:border-primary transition-all hover:scale-105 cursor-pointer bg-card/50 backdrop-blur">
                  <CardHeader>
                    <Icon className="w-10 h-10 text-primary mb-3" />
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Manifesto Teaser */}
      <section className="container py-16">
        <Card className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              We Believe in Radical Hospitality
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              No borders. No gatekeeping. No exploitation. ENAMTILA is a sanctuary where artists
              and spiritual practitioners can thrive without compromise, where community replaces
              competition, and where the sacred is accessible to all.
            </p>
            <Button size="lg" variant="outline" asChild className="border-primary hover:bg-primary/10">
              <Link href="/manifesto">Read Full Manifesto</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container py-20 text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          Ready to Join Us?
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Whether you're an artist, healer, or seeker, there's a place for you in our global community
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
            <Link href="/community">Become a Member</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="border-primary hover:bg-primary/10">
            <Link href="/support">Support ENAMTILA</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="border-primary/30">
            <Link href="/couchsurfing">Host or Stay</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
