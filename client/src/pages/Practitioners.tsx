import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Sparkles, Eye, Feather, Palette, Mic } from "lucide-react";

const practitionerTypes = [
  {
    icon: Heart,
    title: "Spiritual Coaches",
    description: "Life guidance, spiritual mentorship, and transformational coaching",
  },
  {
    icon: Sparkles,
    title: "Healers",
    description: "Energy work, reiki, sound healing, and holistic wellness",
  },
  {
    icon: Eye,
    title: "Psychics & Mediums",
    description: "Tarot, astrology, mediumship, and intuitive readings",
  },
  {
    icon: Feather,
    title: "Writers",
    description: "Poets, essayists, storytellers, and cultural critics",
  },
  {
    icon: Palette,
    title: "Artists",
    description: "Visual artists, performers, and creative practitioners",
  },
  {
    icon: Mic,
    title: "Speakers",
    description: "Thought leaders, activists, and public intellectuals",
  },
];

export default function Practitioners() {
  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            Practitioners
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with spiritual guides, healers, and cultural catalysts from our global community
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Practitioner Types */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practitionerTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Card
                key={type.title}
                className="hover:border-primary transition-all hover:scale-105 cursor-pointer bg-card/50 backdrop-blur"
              >
                <CardHeader>
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <CardTitle className="text-2xl">{type.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {type.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info Card */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 space-y-4">
            <h3 className="text-2xl font-semibold text-foreground">
              Sliding Scale Philosophy
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              All practitioners in our network offer sliding scale pricing to ensure accessibility.
              We believe healing and guidance should never be gatekept by wealth. Pay what you can,
              receive what you need.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
