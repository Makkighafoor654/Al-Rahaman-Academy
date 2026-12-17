import { z } from 'zod';

export const phoneSchema = z.string().regex(/^(03\d{9}|\+923\d{9})$/, 'Use 03XXXXXXXXX or +923XXXXXXXXX');

export const admissionSchema = z.object({
  studentName: z.string().trim().min(2, 'Student name is required'),
  fatherName: z.string().trim().min(2, "Father's name is required"),
  contactNumber: phoneSchema,
  whatsappNumber: phoneSchema,
  address: z.string().trim().min(5, 'Address is required'),
  education: z.enum(['below-matric', 'matric', 'intermediate', 'other']),
  educationOther: z.string().optional().default(''),
  age: z.coerce.number().min(5).max(60),
  gender: z.enum(['male', 'female']),
  courses: z.array(z.string()).min(1, 'Select at least one course'),
  session: z.enum(['girls', 'boys']),
  interests: z.array(z.string()).default([]),
  interestOther: z.string().optional().default(''),
  declarationAccepted: z.literal(true, { errorMap: () => ({ message: 'Declaration is required' }) }),
  studentSignatureName: z.string().trim().min(2, 'Student signature name is required'),
  parentSignatureName: z.string().trim().min(2, 'Parent/guardian name is required'),
  declarationDate: z.string().min(1),
  website: z.string().optional().default(''),
}).superRefine((data, ctx) => {
  if (data.education === 'other' && !data.educationOther.trim()) {
    ctx.addIssue({ code: 'custom', path: ['educationOther'], message: 'Please specify education' });
  }
  if (data.interests.includes('Other') && !data.interestOther.trim()) {
    ctx.addIssue({ code: 'custom', path: ['interestOther'], message: 'Please specify your interest' });
  }
});
