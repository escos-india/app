
'use client';

import { MotionDiv } from '@/components/utils/motion-div';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Briefcase, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const dummyJobs: { id: number; title: string; company: string; location: string; description: string; postDate: string }[] = [];

export default function JobsPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground mb-4">
          Find Your Next Opportunity
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Browse thousands of job openings from top firms in the ACE industry.
        </p>
      </MotionDiv>
      
      <MotionDiv className="my-12 max-w-3xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search job titles, companies, or keywords..." className="pl-12 h-14 text-lg" />
        </div>
      </MotionDiv>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Panel */}
        <MotionDiv
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-1"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Filters</CardTitle>
              <Filter className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Accordion type="multiple" defaultValue={['role', 'type']} className="w-full">
                <AccordionItem value="role">
                  <AccordionTrigger>Job Role</AccordionTrigger>
                  <AccordionContent className="space-y-2">
                    {['Architect', 'Engineer', 'Contractor', 'Designer'].map(role => (
                      <div key={role} className="flex items-center space-x-2">
                        <Checkbox id={role} />
                        <Label htmlFor={role} className="font-normal">{role}</Label>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="type">
                  <AccordionTrigger>Employment Type</AccordionTrigger>
                  <AccordionContent className="space-y-2">
                    {['Full-time', 'Part-time', 'Contract', 'Internship'].map(type => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox id={type} />
                        <Label htmlFor={type} className="font-normal">{type}</Label>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="location">
                  <AccordionTrigger>Location</AccordionTrigger>
                  <AccordionContent>
                    <Input placeholder="City, state, or remote" />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Button className="w-full mt-6">Apply Filters</Button>
            </CardContent>
          </Card>
        </MotionDiv>

        {/* Job Listings */}
        <div className="lg:col-span-3 space-y-6">
          {dummyJobs.length > 0 ? dummyJobs.map((job, index) => (
            <MotionDiv
              key={job.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>{job.title}</CardTitle>
                  <CardDescription className="flex items-center gap-4 pt-1">
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4"/>{job.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4"/>{job.location}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground line-clamp-2">{job.description}</p>
                </CardContent>
                <div className="p-6 pt-0 flex justify-between items-center">
                   <p className="text-sm text-muted-foreground">{job.postDate}</p>
                   <Button>View Details</Button>
                </div>
              </Card>
            </MotionDiv>
          )) : (
            <MotionDiv className="text-center text-muted-foreground py-16 lg:col-span-3">
              <p>No jobs posted at the moment. Please check back later.</p>
            </MotionDiv>
          )}
        </div>
      </div>
    </div>
  );
}
