import { z } from 'zod';

export const phoneSchema = z.string().regex(/^(03\d{9}|\+923\d{9})$/, 'Use 03XXXXXXXXX or +923XXXXXXXXX');
const optionalPhoneSchema = z.preprocess(
  (value) => value === '' || value === null ? undefined : value,
  phoneSchema.optional(),
);
const optionalText = z.preprocess(
  (value) => value === '' || value === null ? undefined : value,
  z.string().trim().optional(),
);
const optionalEnum = (values) => z.preprocess(
  (value) => value === '' || value === null ? undefined : value,
  z.enum(values).optional(),
);

export const admissionSchema = z.object({
  studentName: z.string().trim().min(2, 'Student name is required'),
  fatherName: z.string().trim().min(2, "Father's name is required"),
  contactNumber: phoneSchema,
  whatsappNumber: optionalPhoneSchema,
  address: optionalText,
  education: optionalEnum(['below-matric', 'matric', 'intermediate', 'other']),
  educationOther: optionalText,
  age: z.preprocess(
    (value) => value === '' || value === null ? undefined : Number(value),
    z.number().min(5).max(60).optional(),
  ),
  gender: optionalEnum(['male', 'female']),
  courses: z.array(z.string()).optional().default([]),
  session: optionalEnum(['girls', 'boys']),
  interests: z.array(z.string()).default([]),
  interestOther: optionalText,
  declarationAccepted: z.boolean().optional().default(false),
  studentSignatureName: optionalText,
  parentSignatureName: optionalText,
  declarationDate: optionalText,
  website: z.string().optional().default(''),
});
