import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

const tents = [
  { name: "Bangkok", country: "Thailand", flag: "🇹🇭", description: "Riverside sanctuary in the heart of Southeast Asia" },
  { name: "Hanoi", country: "Vietnam", flag: "🇻🇳", description: "Ancient streets meet modern creativity" },
  { name: "Budapest", country: "Hungary", flag: "🇭🇺", description: "Thermal baths and cultural renaissance" },
  { name: "Prague", country: "Czech Republic", flag: "🇨🇿", description: "Gothic spires and bohemian spirit" },
  { name: "Berlin", country: "Germany", flag: "🇩🇪", description: "Underground art and radical freedom" },
  { name: "Barcelona", country: "Spain", flag: "🇪🇸", description: "Mediterranean magic and Gaudí dreams" },
  { name: "Lisbon", country: "Portugal", flag: "🇵🇹", description: "Fado music and Atlantic sunsets" },
  { name: "Cairo", country: "Egypt", flag: "🇪🇬", description: "Ancient wisdom meets contemporary art" },
  { name: "Marrakech", country: "Morocco", flag: "🇲🇦", description: "Medina mysticism and desert tales" },
  { name: "Mexico City", country: "Mexico", flag: "🇲🇽", description: "Pre-Columbian roots and street art revolution" },
  { name: "São Paulo", country: "Brazil", flag: "🇧🇷", description: "Concrete jungle with tropical soul" },
  { name: "Lagos", country: "Nigeria", flag: "🇳🇬", description: "Afrobeat energy and creative explosion" },
  { name: "Paris", country: "France", flag: "🇫🇷", description: "Eternal city of art and revolution" },
  { name: "London", country: "United Kingdom", flag: "🇬🇧", description: "Multicultural crossroads and underground scenes" },
  { name: "New York", country: "USA", flag: "🇺🇸", description: "Never-sleeping hub of global culture" },
  { name: "Tokyo", country: "Japan", flag: "🇯🇵", description: "Zen temples and neon futures" },
  { name: "Seoul", country: "South Korea", flag: "🇰🇷", description: "K-culture innovation and ancient traditions" },
  { name: "Istanbul", country: "Turkey", flag: "🇹🇷", description: "Bridge between continents and centuries" },
  { name: "Buenos Aires", country: "Argentina", flag: "🇦🇷", description: "Tango passion and literary cafés" },
  { name: "Cape Town", country: "South Africa", flag: "🇿🇦", description: "Mountain meets ocean, cultures converge" },
];

export default function Tents() {
  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            Global Tents
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Twenty sanctuary spaces across the world where artists, healers, and seekers gather
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Tents Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tents.map((tent) => (
            <Card
              key={tent.name}
              className="hover:border-primary transition-all hover:scale-105 cursor-pointer bg-card/50 backdrop-blur"
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">{tent.flag}</span>
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-xl">{tent.name}</CardTitle>
                <CardDescription className="text-sm">{tent.country}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground/80">{tent.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 space-y-4">
            <h3 className="text-2xl font-semibold text-foreground">
              What is a Tent?
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Each ENAMTILA tent is a physical sanctuary—a space for gatherings, performances,
              workshops, and community. Some are cafes, others are studios, galleries, or shared
              living spaces. All are united by our values of radical hospitality, artistic freedom,
              and anti-capitalist practice.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
