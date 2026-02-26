import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { MapView } from "@/components/Map";
import { useCallback } from "react";

const tents = [
  { name: "Bangkok", country: "Thailand", flag: "🇹🇭", lat: 13.7563, lng: 100.5018, description: "Riverside sanctuary in the heart of Southeast Asia" },
  { name: "Hanoi", country: "Vietnam", flag: "🇻🇳", lat: 21.0285, lng: 105.8542, description: "Ancient streets meet modern creativity" },
  { name: "Budapest", country: "Hungary", flag: "🇭🇺", lat: 47.4979, lng: 19.0402, description: "Thermal baths and cultural renaissance" },
  { name: "Prague", country: "Czech Republic", flag: "🇨🇿", lat: 50.0755, lng: 14.4378, description: "Gothic spires and bohemian spirit" },
  { name: "Berlin", country: "Germany", flag: "🇩🇪", lat: 52.5200, lng: 13.4050, description: "Underground art and radical freedom" },
  { name: "Barcelona", country: "Spain", flag: "🇪🇸", lat: 41.3851, lng: 2.1734, description: "Mediterranean magic and Gaudí dreams" },
  { name: "Lisbon", country: "Portugal", flag: "🇵🇹", lat: 38.7223, lng: -9.1393, description: "Fado music and Atlantic sunsets" },
  { name: "Cairo", country: "Egypt", flag: "🇪🇬", lat: 30.0444, lng: 31.2357, description: "Ancient wisdom meets contemporary art" },
  { name: "Marrakech", country: "Morocco", flag: "🇲🇦", lat: 31.6295, lng: -7.9811, description: "Medina mysticism and desert tales" },
  { name: "Mexico City", country: "Mexico", flag: "🇲🇽", lat: 19.4326, lng: -99.1332, description: "Pre-Columbian roots and street art revolution" },
  { name: "São Paulo", country: "Brazil", flag: "🇧🇷", lat: -23.5505, lng: -46.6333, description: "Concrete jungle with tropical soul" },
  { name: "Lagos", country: "Nigeria", flag: "🇳🇬", lat: 6.5244, lng: 3.3792, description: "Afrobeat energy and creative explosion" },
  { name: "Paris", country: "France", flag: "🇫🇷", lat: 48.8566, lng: 2.3522, description: "Eternal city of art and revolution" },
  { name: "London", country: "United Kingdom", flag: "🇬🇧", lat: 51.5074, lng: -0.1278, description: "Multicultural crossroads and underground scenes" },
  { name: "New York", country: "USA", flag: "🇺🇸", lat: 40.7128, lng: -74.0060, description: "Never-sleeping hub of global culture" },
  { name: "Tokyo", country: "Japan", flag: "🇯🇵", lat: 35.6762, lng: 139.6503, description: "Zen temples and neon futures" },
  { name: "Seoul", country: "South Korea", flag: "🇰🇷", lat: 37.5665, lng: 126.9780, description: "K-culture innovation and ancient traditions" },
  { name: "Istanbul", country: "Turkey", flag: "🇹🇷", lat: 41.0082, lng: 28.9784, description: "Bridge between continents and centuries" },
  { name: "Buenos Aires", country: "Argentina", flag: "🇦🇷", lat: -34.6037, lng: -58.3816, description: "Tango passion and literary cafés" },
  { name: "Cape Town", country: "South Africa", flag: "🇿🇦", lat: -33.9249, lng: 18.4241, description: "Mountain meets ocean, cultures converge" },
];

export default function Tents() {
  const handleMapReady = useCallback((map: google.maps.Map) => {
    // Add markers for all tent locations
    tents.forEach((tent) => {
      const marker = new google.maps.Marker({
        position: { lat: tent.lat, lng: tent.lng },
        map: map,
        title: `${tent.name}, ${tent.country}`,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#c9a84c",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
      });

      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; font-family: system-ui;">
            <h3 style="margin: 0 0 4px 0; font-size: 16px; font-weight: 600;">${tent.flag} ${tent.name}</h3>
            <p style="margin: 0; font-size: 13px; color: #666;">${tent.country}</p>
            <p style="margin: 4px 0 0 0; font-size: 12px;">${tent.description}</p>
          </div>
        `,
      });

      marker.addListener("click", () => {
        infoWindow.open(map, marker);
      });
    });

    // Fit bounds to show all markers
    const bounds = new google.maps.LatLngBounds();
    tents.forEach((tent) => {
      bounds.extend({ lat: tent.lat, lng: tent.lng });
    });
    map.fitBounds(bounds);
  }, []);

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

        {/* Interactive Map */}
        <Card className="overflow-hidden bg-card/50 backdrop-blur border-primary/20">
          <CardContent className="p-0">
            <div className="h-[500px] w-full">
              <MapView
                onMapReady={handleMapReady}
                initialCenter={{ lat: 20, lng: 0 }}
                initialZoom={2}
                className="w-full h-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tents Grid */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            All Locations
          </h2>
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
