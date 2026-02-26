import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Moon, Users, Palette, Sparkles, Coffee } from "lucide-react";

const eventTypes = [
  {
    icon: Moon,
    title: "Moon Ceremonies",
    description: "New moon intentions, full moon releases, and lunar rituals",
  },
  {
    icon: Users,
    title: "One Table Dinners",
    description: "Communal meals where strangers become friends",
  },
  {
    icon: Palette,
    title: "Art Openings",
    description: "Gallery shows, performances, and creative celebrations",
  },
  {
    icon: Sparkles,
    title: "Workshops",
    description: "Skill-sharing, healing practices, and creative sessions",
  },
  {
    icon: Coffee,
    title: "Community Gatherings",
    description: "Open circles, discussions, and collective organizing",
  },
];

export default function Events() {
  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            Events
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Gatherings, ceremonies, and celebrations across our global network
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Event Types */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventTypes.map((type) => {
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

        {/* Upcoming Events Placeholder */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Upcoming Events
          </h2>
          <Card className="bg-card/30 backdrop-blur border-primary/20">
            <CardContent className="p-12 text-center space-y-4">
              <Calendar className="w-16 h-16 text-primary mx-auto" />
              <p className="text-lg text-muted-foreground">
                Event calendar coming soon. Each tent will host regular gatherings—check back or{" "}
                <a href="/community" className="text-primary hover:underline">
                  join our community
                </a>{" "}
                to receive updates.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Notified
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Info */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 space-y-4">
            <h3 className="text-2xl font-semibold text-foreground">
              All Events Are Free or Sliding Scale
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe community should never be gatekept by money. Most events are free;
              some request donations to cover costs. No one is ever turned away for lack of funds.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
