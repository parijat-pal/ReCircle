import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, CalendarPlus, Briefcase, ShoppingBasket, Camera } from 'lucide-react';
import Image from 'next/image';
import {
  PlasticIcon,
  PaperIcon,
  MetalIcon,
  GlassIcon,
} from '@/components/icons/waste-icons';
import placeholderImages from '@/lib/placeholder-images.json';

export default function Home() {
  const features = [
    {
      title: 'Schedule a Pickup',
      description: 'Easily schedule a waste pickup at your convenience.',
      href: '/schedule-pickup',
      icon: <CalendarPlus className="h-8 w-8" />,
    },
    {
      title: 'Find Collection Jobs',
      description: 'Browse and accept waste collection jobs in your area.',
      href: '/jobs',
      icon: <Briefcase className="h-8 w-8" />,
    },
    {
      title: 'Marketplace',
      description: 'See what materials recycling industries are looking for.',
      href: '/market',
      icon: <ShoppingBasket className="h-8 w-8" />,
    },
    {
      title: 'Report Waste',
      description: 'Spotted a pile of waste? Report it and help clean up.',
      href: '/report-waste',
      icon: <Camera className="h-8 w-8" />,
    },
  ];

  const wasteTypes = [
    { name: 'Plastic', icon: <PlasticIcon className="h-10 w-10 text-primary" /> },
    { name: 'Paper', icon: <PaperIcon className="h-10 w-10 text-primary" /> },
    { name: 'Metal', icon: <MetalIcon className="h-10 w-10 text-primary" /> },
    { name: 'Glass', icon: <GlassIcon className="h-10 w-10 text-primary" /> },
    { name: 'Organic', icon: <span className="text-3xl">🌱</span> },
    { name: 'E-Waste', icon: <span className="text-3xl">📱</span> },
  ];
  
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 p-4 md:p-8">
        <section className="mb-12">
          <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={placeholderImages.placeholderImages[0].imageUrl}
              alt={placeholderImages.placeholderImages[0].description}
              fill
              className="object-cover"
              data-ai-hint={placeholderImages.placeholderImages[0].imageHint}
              priority
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-headline">
                Join the Circular Economy
              </h1>
              <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
                Connect with local waste pickers and recycling industries to give waste a new life.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 font-headline text-center">Our Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                <CardHeader className="flex-row items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    {feature.icon}
                  </div>
                  <div>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={feature.href}>
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 font-headline text-center">What We Handle</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {wasteTypes.map((type) => (
              <Card key={type.name} className="p-6 flex flex-col items-center justify-center hover:bg-accent/20 transition-colors">
                {type.icon}
                <p className="mt-4 font-semibold">{type.name}</p>
              </Card>
            ))}
          </div>
        </section>
        
        <section>
          <Card className="bg-primary/90 text-primary-foreground">
            <div className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="text-3xl font-bold mb-2 font-headline">Make an Impact</h2>
                <p className="max-w-lg">
                  Every piece of waste you report or recycle contributes to a cleaner planet and supports local economies. Start your journey with ReCircle today!
                </p>
              </div>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/report-waste">
                  Report Waste Now
                </Link>
              </Button>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
