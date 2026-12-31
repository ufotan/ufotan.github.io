// Next handles the Pages base path for Link, but not for plain assets or images.
export function asset(path: string) {
  return path.startsWith("/") ? `${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}${path}` : path;
}

export const profile = {
  email: "ufotanshin0508@gmail.com",
  linkedin: "https://www.linkedin.com/in/shin-tan/",
  github: "https://github.com/ufotan",
  resume: asset("/Shin-Tan-Resume.pdf"),
  court: "https://courtiq-matchup.surebarracuda6.chatgpt.site",
  futurePark: "https://ufotan.github.io/futurepark/",
};

export const positions = [
  {
    company: "Altera",
    role: "Software Engineer Intern",
    period: "May 2026 – Present",
    story: "I work on the C++ compiler that turns high-level code into FPGA hardware. Fixing a bottleneck made matrix multiplication run four times faster.",
    tools: "C++ · High-level synthesis · FPGA",
  },
  {
    company: "Kardium",
    role: "Software Engineering Co-op",
    period: "Sep 2025 – Apr 2026",
    story: "I sped up internal tools used in medical device development and wrote regression tests for more than 40 features.",
    tools: "Java · JUnit · Medical devices",
  },
  {
    company: "CREST.BD",
    role: "Software Developer",
    period: "Oct 2024 – Apr 2025",
    story: "I built the Android version of PolarUs, a mental health app for people living with bipolar disorder. I added dark mode and layouts that adapt to larger text.",
    tools: "Kotlin · Jetpack Compose · Android",
  },
  {
    company: "Brokol",
    role: "Software Developer",
    period: "Nov 2023 – Oct 2024",
    story: "I built a grocery app for iOS and Android, connected the meal planner to recipe services, and made signing in faster.",
    tools: "React Native · Next.js · Firebase",
  },
];
