import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Users, Heart, Globe, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const ways = [
  {
    icon: Users,
    title: "Attend Events",
    description: "Join gatherings, workshops, and ceremonies at any tent",
  },
  {
    icon: Heart,
    title: "Offer Services",
    description: "Share your healing, art, or teaching with the community",
  },
  {
    icon: Globe,
    title: "Host or Stay",
    description: "Open your home to traveling artists or find accommodation",
  },
  {
    icon: Sparkles,
    title: "Contribute",
    description: "Donate time, skills, or resources to support the network",
  },
];

export default function Community() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    interests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll be in touch soon.");
    setFormData({ name: "", email: "", city: "", interests: "" });
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            Community
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join a global network of artists, healers, and cultural catalysts
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Ways to Participate */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Ways to Participate
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ways.map((way) => {
              const Icon = way.icon;
              return (
                <Card
                  key={way.title}
                  className="hover:border-primary transition-all bg-card/50 backdrop-blur"
                >
                  <CardHeader>
                    <Icon className="w-10 h-10 text-primary mb-3" />
                    <CardTitle className="text-xl">{way.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{way.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Join Form */}
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card/50 backdrop-blur border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl text-center">Join ENAMTILA</CardTitle>
              <CardDescription className="text-center text-base">
                Tell us about yourself and how you'd like to connect
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Where are you based?"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interests">Tell us about yourself</Label>
                  <Textarea
                    id="interests"
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    placeholder="What brings you to ENAMTILA? What do you offer or seek?"
                    rows={5}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                  Submit
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Manifesto Link */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 text-center space-y-4">
            <h3 className="text-2xl font-semibold text-foreground">
              Read Our Manifesto
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              ENAMTILA is more than a network—it's a movement. We're building alternatives to
              capitalist extraction, nationalist borders, and cultural gatekeeping.
            </p>
            <Button variant="outline" size="lg" className="border-primary hover:bg-primary/10">
              Read Full Manifesto
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
