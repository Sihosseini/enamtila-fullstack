import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Film, Camera, Palette, Monitor, Layers } from "lucide-react";

const categories = [
  {
    icon: Film,
    title: "Films",
    description: "Documentary, experimental, and narrative cinema",
    count: 24,
  },
  {
    icon: Camera,
    title: "Photography",
    description: "Street, portrait, landscape, and conceptual photography",
    count: 156,
  },
  {
    icon: Palette,
    title: "Painting",
    description: "Oil, acrylic, watercolor, and mixed techniques",
    count: 89,
  },
  {
    icon: Monitor,
    title: "Digital Art",
    description: "3D, generative, and digital illustration",
    count: 67,
  },
  {
    icon: Layers,
    title: "Mixed Media",
    description: "Collage, assemblage, and experimental forms",
    count: 43,
  },
];

export default function Gallery() {
  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated collection of works from artists across our global network
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.title}
                className="hover:border-primary transition-all hover:scale-105 cursor-pointer bg-card/50 backdrop-blur"
              >
                <CardHeader>
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <CardTitle className="text-2xl">{category.title}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    {category.count} works
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80">{category.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Coming Soon Note */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 text-center">
            <p className="text-lg text-muted-foreground">
              Full gallery with artwork submissions coming soon. Artists can{" "}
              <a href="/community" className="text-primary hover:underline">
                join our community
              </a>{" "}
              to be notified when submissions open.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
