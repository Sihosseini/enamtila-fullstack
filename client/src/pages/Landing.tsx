import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
];

const cities = [
  { name: "Bangkok", country: "Thailand", flag: "🇹🇭" },
  { name: "Hanoi", country: "Vietnam", flag: "🇻🇳" },
  { name: "Budapest", country: "Hungary", flag: "🇭🇺" },
  { name: "Prague", country: "Czech Republic", flag: "🇨🇿" },
  { name: "Berlin", country: "Germany", flag: "🇩🇪" },
  { name: "Barcelona", country: "Spain", flag: "🇪🇸" },
  { name: "Lisbon", country: "Portugal", flag: "🇵🇹" },
  { name: "Cairo", country: "Egypt", flag: "🇪🇬" },
  { name: "Marrakech", country: "Morocco", flag: "🇲🇦" },
  { name: "Mexico City", country: "Mexico", flag: "🇲🇽" },
  { name: "São Paulo", country: "Brazil", flag: "🇧🇷" },
  { name: "Lagos", country: "Nigeria", flag: "🇳🇬" },
  { name: "Paris", country: "France", flag: "🇫🇷" },
  { name: "London", country: "United Kingdom", flag: "🇬🇧" },
  { name: "New York", country: "USA", flag: "🇺🇸" },
  { name: "Tokyo", country: "Japan", flag: "🇯🇵" },
  { name: "Seoul", country: "South Korea", flag: "🇰🇷" },
  { name: "Istanbul", country: "Turkey", flag: "🇹🇷" },
  { name: "Buenos Aires", country: "Argentina", flag: "🇦🇷" },
  { name: "Cape Town", country: "South Africa", flag: "🇿🇦" },
];

export default function Landing() {
  const [, setLocation] = useLocation();

  const handleLanguageSelect = (langCode: string) => {
    setLocation(`/home?lang=${langCode}`);
  };

  const handleCitySelect = (city: string) => {
    setLocation(`/tents?city=${encodeURIComponent(city)}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-6xl w-full space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold text-primary">
            ENAMTILA
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground italic">
            House of Life — A Global Sanctuary
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Language Selection */}
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-center text-foreground">
            Choose Your Language
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {languages.map((lang) => (
              <Card
                key={lang.code}
                className="cursor-pointer hover:border-primary transition-all hover:scale-105 bg-card/50 backdrop-blur"
                onClick={() => handleLanguageSelect(lang.code)}
              >
                <CardContent className="p-6 text-center space-y-2">
                  <div className="text-4xl">{lang.flag}</div>
                  <div className="font-semibold text-foreground">{lang.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* City Selection */}
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-center text-foreground">
            Or Select Your City
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {cities.map((city) => (
              <Card
                key={city.name}
                className="cursor-pointer hover:border-primary transition-all hover:scale-105 bg-card/50 backdrop-blur"
                onClick={() => handleCitySelect(city.name)}
              >
                <CardContent className="p-4 text-center space-y-1">
                  <div className="text-2xl">{city.flag}</div>
                  <div className="font-semibold text-sm text-foreground">
                    {city.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {city.country}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Skip Button */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setLocation("/home")}
            className="border-primary/30 hover:border-primary hover:bg-primary/10"
          >
            Skip & Enter
          </Button>
        </div>
      </div>
    </div>
  );
}
