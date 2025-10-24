export interface Slide {
  slug: string;
  title: string;
  description?: string;
}

export const slides: Slide[] = [
  { slug: "intro", title: "Welcome", description: "Introduction to the presentation" },
  { slug: "css-view-transitions", title: "CSS View Transitions", description: "Understanding the View Transitions API" },
  { slug: "demo", title: "Demo Time", description: "Live demonstration of transitions" },
  { slug: "outro", title: "Thank You", description: "Wrap up and questions" },
];

export function getSlideIndex(slug: string): number {
  return slides.findIndex(s => s.slug === slug);
}

export function getSlideByIndex(index: number): Slide | undefined {
  return slides[index];
}

export function getSlideBySlug(slug: string): Slide | undefined {
  return slides.find(s => s.slug === slug);
}

export function getNextSlide(currentIndex: number): Slide | undefined {
  return slides[currentIndex + 1];
}

export function getPrevSlide(currentIndex: number): Slide | undefined {
  return slides[currentIndex - 1];
}

export function getTotalSlides(): number {
  return slides.length;
}

