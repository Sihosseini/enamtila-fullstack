import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Coins, Gift, Sparkles, Globe } from "lucide-react";

const fundingStreams = [
  {
    icon: Heart,
    title: "Community Donations",
    description: "Voluntary contributions from members who believe in our mission",
    impact: "40% of funding",
  },
  {
    icon: Users,
    title: "Sliding Scale Services",
    description: "Those who can afford to pay more subsidize access for those who can't",
    impact: "30% of funding",
  },
  {
    icon: Coins,
    title: "Artist Commissions",
    description: "Small percentage from commissioned work facilitated through our network",
    impact: "15% of funding",
  },
  {
    icon: Gift,
    title: "Grants & Solidarity Funds",
    description: "Support from aligned foundations and mutual aid networks",
    impact: "15% of funding",
  },
];

const principles = [
  {
    icon: Sparkles,
    title: "No Extraction",
    description: "We don't take platform fees from artist sales. 100% goes to creators.",
  },
  {
    icon: Globe,
    title: "Transparent Finances",
    description: "All income and expenses are publicly documented. No hidden costs.",
  },
  {
    icon: Users,
    title: "Collective Ownership",
    description: "ENAMTILA is owned by its members, not investors or shareholders.",
  },
];

export default function Support() {
  return (
    <div className="min-h-screen py-16">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary">
            How We Sustain
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            ENAMTILA is not a business—it's a commons. Here's how we keep the lights on without
            extracting from artists or gatekeeping access.
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </div>

        {/* Funding Streams */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Our Funding Model
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {fundingStreams.map((stream) => {
              const Icon = stream.icon;
              return (
                <Card
                  key={stream.title}
                  className="hover:border-primary transition-all bg-card/50 backdrop-blur"
                >
                  <CardHeader>
                    <Icon className="w-12 h-12 text-primary mb-4" />
                    <CardTitle className="text-2xl">{stream.title}</CardTitle>
                    <CardDescription className="text-base text-primary/80 font-semibold">
                      {stream.impact}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{stream.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Principles */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground text-center">
            Our Principles
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <Card
                  key={principle.title}
                  className="bg-card/50 backdrop-blur border-primary/20 text-center"
                >
                  <CardHeader>
                    <Icon className="w-10 h-10 text-primary mx-auto mb-3" />
                    <CardTitle className="text-xl">{principle.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground/80">{principle.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Detailed Explanation */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              Why This Model?
            </h3>
            
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Most platforms extract value from creators. Patreon takes 5-12%, Etsy takes 6.5%
                + transaction fees, Airbnb takes 14-20%. These fees compound, making it harder
                for artists—especially those from the Global South—to survive on their work.
              </p>
              
              <p>
                <strong className="text-foreground">ENAMTILA refuses extraction.</strong> When you
                buy art through our marketplace, 100% goes to the artist. When you book a healing
                session, the practitioner keeps everything. When you stay with a host, no
                middleman takes a cut.
              </p>
              
              <p>
                Instead, we ask those who <em>can</em> contribute to do so voluntarily. Wealthier
                members pay more for workshops and events (sliding scale). Those who benefit from
                the network donate what they can. Foundations aligned with our values provide
                grants.
              </p>
              
              <p>
                This model isn't "scalable" in Silicon Valley terms—and that's the point. We're
                not trying to become a billion-dollar unicorn. We're building infrastructure for
                a post-capitalist cultural commons.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Transparency */}
        <Card className="bg-card/30 backdrop-blur border-primary/20">
          <CardContent className="p-8 space-y-4">
            <h3 className="text-2xl font-semibold text-foreground">
              Financial Transparency
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every month, we publish a detailed breakdown of income and expenses. You can see
              exactly where money comes from and where it goes: server costs, tent rent, artist
              stipends, mutual aid distributions.
            </p>
            <Button variant="outline" size="lg" className="border-primary hover:bg-primary/10">
              View Financial Reports (Coming Soon)
            </Button>
          </CardContent>
        </Card>

        {/* Support CTA */}
        <div className="text-center space-y-6 py-8">
          <h2 className="text-3xl font-bold text-foreground">
            Support ENAMTILA
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            If you value what we're building and have the means, consider contributing. Every
            donation—whether $5 or $500—helps us keep this sanctuary free and accessible.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Heart className="w-5 h-5 mr-2" />
              Make a Donation
            </Button>
            <Button variant="outline" size="lg" className="border-primary hover:bg-primary/10">
              Become a Monthly Supporter
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Can't donate? Share our work, host an artist, or contribute your skills. There are
            many ways to sustain the commons.
          </p>
        </div>
      </div>
    </div>
  );
}
