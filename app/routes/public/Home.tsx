import type { Route } from "./+types/Home";
import { Link } from 'react-router';
import { Button } from '~/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/Card';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pharmacist Store - Home" },
    { name: "description", content: "Your trusted source for quality pharmaceutical products" },
  ];
}

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Pharmacist Store</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Your trusted source for quality pharmaceutical products
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/products">
            <Button size="lg">Browse Products</Button>
          </Link>
          <Link to="/news">
            <Button size="lg" variant="outline">
              Latest News
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quality Products</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We offer only the highest quality pharmaceutical products from trusted manufacturers.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expert Support</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Our team of pharmacists is always ready to help you with any questions.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fast Delivery</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Quick and reliable delivery to ensure you get your products when you need them.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
