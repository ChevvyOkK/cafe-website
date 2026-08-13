export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  city: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "The best flat white I've had outside of Melbourne. Seriously.",
    name: "James K.",
    city: "Dublin",
  },
  {
    id: "2",
    quote:
      "I came for the coffee and stayed for the atmosphere. Pure magic.",
    name: "Sophie M.",
    city: "Paris",
  },
  {
    id: "3",
    quote:
      "Their V60 changed how I think about filter coffee forever.",
    name: "Marco T.",
    city: "Milan",
  },
  {
    id: "4",
    quote:
      "The baristas actually know what they're talking about. Refreshing.",
    name: "Anna L.",
    city: "Warsaw",
  },
  {
    id: "5",
    quote:
      "Most instagrammable cafe in the city, but the coffee lives up to it.",
    name: "Lea B.",
    city: "Berlin",
  },
  {
    id: "6",
    quote: "I've tried every item on the menu. No regrets.",
    name: "Tom W.",
    city: "Amsterdam",
  },
];
