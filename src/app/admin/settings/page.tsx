'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Settings, Save } from 'lucide-react';
import { MotionDiv } from '@/components/utils/motion-div';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Settings /> Admin Settings
        </h1>
        <p className="text-muted-foreground mt-2">
          Configure platform-wide settings and integrations.
        </p>
      </MotionDiv>
      <Card>
        <CardHeader>
          <CardTitle>SMS Provider (Twilio)</CardTitle>
          <CardDescription>
            API keys are managed via environment variables and are not displayed here for security.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="twilio-sid">Twilio SID</Label>
            <Input id="twilio-sid" value="AC********************************" disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="twilio-token">Twilio Auth Token</Label>
            <Input id="twilio-token" type="password" value="••••••••••••••••••••••••••••••••" disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="twilio-from">Twilio From Number</Label>
            <Input id="twilio-from" value="+15017122661" disabled />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Emulator Settings</CardTitle>
          <CardDescription>
            Settings for local development and testing.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="sms-emulator" className="text-base">
                Enable SMS Emulator Fallback
              </Label>
              <p className="text-sm text-muted-foreground">
                If enabled, OTPs will be logged to the console instead of being sent via SMS.
              </p>
            </div>
            <Switch id="sms-emulator" defaultChecked />
          </div>
        </CardContent>
      </Card>
       <div className="flex justify-end">
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
    </div>
  );
}
