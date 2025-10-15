'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Package } from 'lucide-react';
import { MotionDiv } from '@/components/utils/motion-div';

const packages = [
  {
    id: 'free',
    title: 'Free',
    price: '0',
    expiryDays: 365,
    features: [
      '1 Regular Listing',
      'No Video Listing',
      'No Website Link',
      'Max 5 Images per Listing',
    ],
  },
  {
    id: 'silver',
    title: 'Silver',
    price: '100',
    expiryDays: 365,
    features: [
      '5 Regular Listings',
      'Video Listing',
      'Website Link',
      'Max 10 Images per Listing',
    ],
  },
  {
    id: 'gold',
    title: 'Gold',
    price: '200',
    expiryDays: 365,
    features: [
      '10 Regular Listings',
      'Video Listing',
      'Website Link',
      'Max 20 Images per Listing',
      'Price Range Display',
      'Business Hours Display',
    ],
  },
  {
    id: 'platinum',
    title: 'Platinum',
    price: '500',
    expiryDays: 365,
    features: [
      'Unlimited Regular Listings',
      'Video Listing',
      'Website Link',
      'Unlimited Images',
      'Price Range Display',
      'Business Hours Display',
      'Allow Tags & Coupon Codes',
      'Create Events',
      'Bump Listing (5 times)',
      '1 Featured Listing',
    ],
  },
];

export default function PackagesPage() {
  return (
    <div className="space-y-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Package /> Packages & Payments
        </h1>
        <p className="text-muted-foreground mt-2">
          View subscription packages and manage user payments.
        </p>
      </MotionDiv>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((pkg, index) => (
          <MotionDiv
            key={pkg.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-primary">{pkg.title}</CardTitle>
                <CardDescription>
                  <span className="text-3xl font-bold">${pkg.price}</span>
                  /year
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-3">
                {pkg.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </MotionDiv>
        ))}
      </div>
    </div>
  );
}
