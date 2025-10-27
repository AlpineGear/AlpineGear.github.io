import Header from '@/components/Header';
import { Card } from '@/components/ui/card';
import { Mountain, Award, Users, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">About Alpine Gear</h1>
            <p className="text-xl text-muted-foreground">
              Your trusted partner for premium outdoor sports equipment since 2005
            </p>
          </div>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-lg">
              At Alpine Gear, we're passionate about outdoor sports and providing athletes with the best
              equipment to enhance their performance. Our curated selection of ski waxes, maintenance tools,
              and care products represents years of expertise and partnerships with leading manufacturers.
            </p>
            <p className="text-lg">
              Whether you're a professional athlete or weekend enthusiast, we're committed to helping you
              achieve your best on the slopes, trails, and beyond.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="p-6 text-center">
              <Mountain className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Premium Quality</h3>
              <p className="text-sm text-muted-foreground">Only the finest products from trusted brands</p>
            </Card>

            <Card className="p-6 text-center">
              <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Expert Advice</h3>
              <p className="text-sm text-muted-foreground">Guidance from experienced professionals</p>
            </Card>

            <Card className="p-6 text-center">
              <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Community</h3>
              <p className="text-sm text-muted-foreground">Join thousands of satisfied customers</p>
            </Card>

            <Card className="p-6 text-center">
              <Globe className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold mb-2">Worldwide Shipping</h3>
              <p className="text-sm text-muted-foreground">Fast delivery to your door</p>
            </Card>
          </div>

          <Card className="p-8 bg-gradient-card">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground mb-4">
              To empower outdoor enthusiasts with professional-grade equipment and knowledge, making
              premium performance accessible to everyone who loves the mountains.
            </p>
            <p className="text-muted-foreground">
              We believe that the right equipment can transform your experience, whether you're racing
              down slopes or maintaining your gear for the next adventure.
            </p>
          </Card>
        </div>
      </main>
    </div>
  );
}
