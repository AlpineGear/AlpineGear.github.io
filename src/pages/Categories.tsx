import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import { Card } from '@/components/ui/card';
import { products } from '@/data/products';
import { Sparkles, Wrench, Shield, Shirt, Backpack, Mountain, HeartPulse } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'Waxing': <Sparkles className="h-12 w-12 text-primary" />,
  'Tools': <Wrench className="h-12 w-12 text-primary" />,
  'Care': <HeartPulse className="h-12 w-12 text-primary" />,
  'Safety Equipment': <Shield className="h-12 w-12 text-primary" />,
  'Accessories': <Mountain className="h-12 w-12 text-primary" />,
  'Apparel': <Shirt className="h-12 w-12 text-primary" />,
  'Backpacks & Bags': <Backpack className="h-12 w-12 text-primary" />,
  'Climbing Equipment': <Mountain className="h-12 w-12 text-primary" />,
};

const categoryDescriptions: Record<string, string> = {
  'Waxing': 'Professional ski and snowboard waxes for all conditions and temperatures',
  'Tools': 'Essential maintenance and tuning tools for optimal equipment performance',
  'Care': 'Protective sprays and care products to extend gear lifespan',
  'Safety Equipment': 'Critical safety gear for mountain sports and backcountry adventures',
  'Accessories': 'High-quality accessories to enhance your outdoor experience',
  'Apparel': 'Technical clothing designed for comfort and performance in extreme conditions',
  'Backpacks & Bags': 'Durable storage solutions for all your outdoor adventures',
  'Climbing Equipment': 'Professional climbing gear for sport and alpine climbing',
};

export default function Categories() {
  const categories = Array.from(new Set(products.map(p => p.category)));
  
  const categoryInfo: Record<string, { description: string; count: number }> = {};
  categories.forEach(cat => {
    categoryInfo[cat] = {
      description: categoryDescriptions[cat] || `Premium ${cat.toLowerCase()} products for professional results`,
      count: products.filter(p => p.category === cat).length
    };
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Product Categories</h1>
            <p className="text-xl text-muted-foreground">
              Explore our comprehensive range of outdoor sports equipment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(category => (
              <Link key={category} to={`/?category=${category}`}>
                <Card className="p-6 hover:shadow-hover transition-all group h-full">
                  <div className="mb-4">
                    {categoryIcons[category] || <Mountain className="h-12 w-12 text-primary" />}
                  </div>
                  <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {category}
                  </h2>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {categoryInfo[category].description}
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    {categoryInfo[category].count} products →
                  </p>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-card rounded-lg border">
            <h2 className="text-2xl font-bold mb-4 text-center">Why Choose Alpine Gear?</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="font-semibold mb-2">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Every product is carefully selected from trusted brands
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Expert Support</h3>
                <p className="text-sm text-muted-foreground">
                  Our team is here to help you choose the right gear
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Fast Shipping</h3>
                <p className="text-sm text-muted-foreground">
                  Quick delivery to get you on the mountain faster
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
