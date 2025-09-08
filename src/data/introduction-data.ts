export interface IntroductionData {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const introductionData: IntroductionData[] = [
  {
    id: "introduction",
    number: "/01",
    title: "/Introduction",
    description: "At Anith Design Studio, we craft interiors that balance beauty and purpose. From concept to completion, our work is defined by creativity, precision, and a dedication to creating spaces that inspire and endure.",
  },
  {
    id: "philosophy",
    number: "/02",
    title: "/Philosophy",
    description: "We believe that exceptional design emerges from understanding how people live, work, and connect within their spaces. Every project begins with listening, evolving into environments that reflect authenticity and enhance daily experiences.",
  },
  {
    id: "approach",
    number: "/03",
    title: "/Approach",
    description: "Our collaborative process integrates architectural understanding with interior sophistication. We work closely with clients to transform visions into reality, ensuring every detail serves both aesthetic beauty and functional excellence.",
  }
];
