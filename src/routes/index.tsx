import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Ticker } from "@/components/portfolio/Ticker";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Flagship } from "@/components/portfolio/Flagship";
import { Projects } from "@/components/portfolio/Projects";
import { Architecture } from "@/components/portfolio/Architecture";
import { Skills } from "@/components/portfolio/Skills";
import { Demo } from "@/components/portfolio/Demo";
import { GithubSection } from "@/components/portfolio/GithubSection";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Haroon Rasheed — AI & Quant Systems Engineer" },
      {
        name: "description",
        content:
          "Haroon Rasheed builds AI-powered financial intelligence and market analytics systems — LSTM forecasting, sentiment pipelines, and institutional-grade trading dashboards.",
      },
      { property: "og:title", content: "Haroon Rasheed — AI & Quant Systems Engineer" },
      { property: "og:description", content: "AI-powered financial intelligence and quantitative trading systems." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="pt-14">
        <Hero />
        <Ticker />
        <About />
        <Flagship />
        <Projects />
        <Architecture />
        <Skills />
        <Demo />
        <GithubSection />
        <Contact />
      </main>
    </div>
  );
}
