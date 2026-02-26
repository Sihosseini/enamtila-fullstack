import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Image, Printer, Sparkles, Brush } from "lucide-react";

const categories = [
  {
    icon: Image,
    title: "Original Artworks",
    description: "One-of-a-kind pieces from our artist collective",
    priceRange: "Sliding scale",
  },
  {
    icon: Printer,
    title: "Limited Prints",
    description: "High-quality reproductions, numbered and signed",
    priceRange: "$20-200",
  },
  {
    icon: Sparkles,
    title: "Healing Sessions",
    description: "Energy work, readings, and spiritual guidance",
    priceRange: "By donation",
  },
  {
    icon: Brush,
    title: "Commissions",
    description: "Custom artwork, writing, or creative services",
    priceRange: "Negotiable",
  },
];

export default function Marketplace() {
  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            Marketplace
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Support artists directly. All proceeds go to creators, with no platform fees.
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.title}
                className="hover:border-primary transition-all hover:scale-105 cursor-pointer bg-card/50 backdrop-blur"
              >
                <CardHeader>
                  <Icon className="w-10 h-10 text-primary mb-3" />
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                  <CardDescription className="text-sm text-primary/80">
                    {category.priceRange}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground/80">{category.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Featured Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Our Philosophy
          </h2>
          <Card className="bg-card/30 backdrop-blur border-primary/20">
            <CardContent className="p-8 space-y-6">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  💰 Sliding Scale Pricing
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Most items offer flexible pricing. Pay what you can afford. Artists set minimum
                  prices to sustain their practice, but we trust the community to contribute fairly.
                </p>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  🚫 Zero Platform Fees
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Unlike Etsy, Patreon, or other platforms, we take nothing. 100% of your payment
                  goes directly to the artist. ENAMTILA is funded by community donations, not
                  extraction.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground">
                  🌍 Global Solidarity
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Artists from the Global South often face currency barriers and payment processor
                  discrimination. We're building alternative infrastructure to ensure everyone can
                  participate equally.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            <ShoppingBag className="w-5 h-5 mr-2" />
            Browse Listings (Coming Soon)
          </Button>
          <p className="text-sm text-muted-foreground">
            Marketplace launches Q2 2026. Artists can{" "}
            <a href="/community" className="text-primary hover:underline">
              join now
            </a>{" "}
            to be first in line.
          </p>
        </div>
      </div>
    </div>
  );
}
