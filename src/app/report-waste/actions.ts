'use server';

import { z } from 'zod';
import { analyzeWasteImage, type AnalyzeWasteImageOutput } from '@/ai/flows/analyze-waste-image';

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const reportWasteSchema = z.object({
  photo: z
    .any()
    .refine((file) => file?.size > 0, 'Photo is required.')
    .refine(
      (file) => file?.size <= MAX_FILE_SIZE,
      `Max file size is 5MB.`
    )
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
      'Only .jpg, .png, and .webp formats are supported.'
    ),
  latitude: z.coerce.number({invalid_type_error: "Latitude is required."}).min(-90).max(90),
  longitude: z.coerce.number({invalid_type_error: "Longitude is required."}).min(-180).max(180),
});

export type ReportWasteState = {
  message?: string;
  errors?: {
    photo?: string[];
    latitude?: string[];
    longitude?: string[];
    _form?: string[];
  };
  result?: AnalyzeWasteImageOutput;
  timestamp?: number;
};

export async function submitReport(
  prevState: ReportWasteState,
  formData: FormData
): Promise<ReportWasteState> {
  const validatedFields = reportWasteSchema.safeParse({
    photo: formData.get('photo'),
    latitude: formData.get('latitude'),
    longitude: formData.get('longitude'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
    };
  }

  const { photo, latitude, longitude } = validatedFields.data;

  try {
    const photoBuffer = await photo.arrayBuffer();
    const photoDataUri = `data:${photo.type};base64,${Buffer.from(
      photoBuffer
    ).toString('base64')}`;
    
    const result = await analyzeWasteImage({
      photoDataUri,
      latitude,
      longitude,
    });

    return {
      message: 'Report submitted successfully!',
      result,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred. Please try again.',
      errors: {
        _form: ['An unexpected error occurred during analysis. Please try again.'],
      },
    };
  }
}
