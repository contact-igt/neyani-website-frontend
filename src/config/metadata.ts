import type { Metadata } from "next";
import { hospital } from "@/content/hospital";
import { absoluteUrl } from "@/config/site";

export function getOpenGraphMetadata(path: string): Metadata["openGraph"] {
  return {
    title: `${hospital.name} — Eye Hospital & Specialist in Gandhidham, Gujarat`,
    description:
      "Advanced eye care in Gandhidham, Gujarat — cataract surgery, glaucoma, diabetic retina care, pediatric ophthalmology, and more.",
    url: absoluteUrl(path),
    siteName: hospital.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${hospital.name} Building Facade in Gandhidham, Gujarat`,
      },
    ],
  };
}
