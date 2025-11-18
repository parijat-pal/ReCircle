'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitReport, type ReportWasteState } from '@/app/report-waste/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, Upload, X, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const initialState: ReportWasteState = {};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="w-full" disabled={pending}>
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {pending ? 'Analyzing...' : 'Submit Report'}
        </Button>
    )
}

export function ReportWasteForm() {
  const [formState, formAction] = useFormState(submitReport, initialState);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };
  
  const handleGetLocation = () => {
    setIsLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
        setIsLocating(false);
      },
      (error) => {
        setLocationError('Could not get location. Please enter manually or check browser permissions.');
        setIsLocating(false);
      }
    );
  };

  useEffect(() => {
    if (formState.message && formState.result) {
      formRef.current?.reset();
      setImagePreview(null);
      setLocation(null);
    }
  }, [formState.timestamp]);
  
  return (
    <div className="space-y-6">
      <form ref={formRef} action={formAction} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="photo">Waste Site Photo</Label>
          <div className="relative">
            <Input
              id="photo"
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleImageChange}
              ref={fileInputRef}
            />
            <label
              htmlFor="photo"
              className="cursor-pointer border-2 border-dashed border-muted-foreground/50 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-primary transition-colors min-h-[150px]"
            >
              {imagePreview ? (
                <div className="relative w-full h-48">
                  <Image
                    src={imagePreview}
                    alt="Waste site preview"
                    fill
                    className="object-contain rounded-md"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-7 w-7 z-10"
                    onClick={(e) => {
                      e.preventDefault();
                      setImagePreview(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                  >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Remove image</span>
                  </Button>
                </div>
              ) : (
                <>
                  <Upload className="h-10 w-10 text-muted-foreground" />
                  <span className="mt-2 text-sm font-medium">Click to upload or drag and drop</span>
                  <span className="text-xs text-muted-foreground">PNG, JPG, WEBP up to 5MB</span>
                </>
              )}
            </label>
          </div>
          {formState?.errors?.photo && <p className="text-sm font-medium text-destructive">{formState.errors.photo[0]}</p>}
        </div>

        <div className="space-y-2">
          <Label>Location</Label>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button type="button" variant="outline" onClick={handleGetLocation} disabled={isLocating} className="shrink-0">
              {isLocating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <MapPin className="mr-2 h-4 w-4" />}
              {isLocating ? 'Getting...' : 'Use Current Location'}
            </Button>
            <div className="flex gap-2 w-full">
              <Input
                id="latitude"
                name="latitude"
                type="number"
                step="any"
                placeholder="Latitude"
                defaultValue={location?.lat}
                key={`lat-${location?.lat}`}
                required
              />
              <Input
                id="longitude"
                name="longitude"
                type="number"
                step="any"
                placeholder="Longitude"
                defaultValue={location?.lon}
                key={`lon-${location?.lon}`}
                required
              />
            </div>
          </div>
          {locationError && <p className="text-sm font-medium text-destructive">{locationError}</p>}
          {(formState?.errors?.latitude || formState?.errors?.longitude) && (
            <p className="text-sm font-medium text-destructive">
              {formState.errors.latitude?.[0] || formState.errors.longitude?.[0] || "A valid location is required."}
            </p>
          )}
        </div>
        
        <SubmitButton />

        {formState?.errors?._form && (
          <div className="flex items-center gap-2 text-sm font-medium text-destructive p-3 bg-destructive/10 rounded-md">
            <AlertCircle className="h-4 w-4" />
            <p>{formState.errors._form[0]}</p>
          </div>
        )}
      </form>

      {formState.result && (
        <Card className="bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary-foreground">
              <CheckCircle className="text-green-500" />
              Analysis Complete
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Identified Waste Types:</h3>
              <div className="flex flex-wrap gap-2">
                {formState.result.wasteTypes.map((type) => (
                  <Badge key={type} variant="secondary">{type}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Alert Message Sent:</h3>
              <p className="text-sm p-3 bg-background/50 rounded-md">{formState.result.alertMessage}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
