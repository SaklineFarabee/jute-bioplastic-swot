import { useRoute, Link } from "wouter";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const slides = [
  { id: "title_slide", title: "The Green Revolution in Packaging", number: 1 },
  { id: "intro_problem_solution", title: "The Global Plastic Crisis", number: 2 },
  { id: "intro_problem_solution_cont", title: "Jute Bioplastic: The Solution", number: 3 },
  { id: "swot_overview", title: "Strategic Framework", number: 4 },
  { id: "strengths_analysis", title: "Strengths Analysis", number: 5 },
  { id: "weaknesses_analysis", title: "Weaknesses Analysis", number: 6 },
  { id: "opportunities_analysis", title: "Opportunities Analysis", number: 7 },
  { id: "threats_analysis", title: "Threats Analysis", number: 8 },
  { id: "strategic_imperatives", title: "Strategic Imperatives", number: 9 },
  { id: "recommendations", title: "Implementation Strategy", number: 10 },
  { id: "conclusion_cta", title: "Investment Opportunity", number: 11 },
];

export default function SlidePage() {
  const [, params] = useRoute("/slides/:slideId");
  const slideId = params?.slideId;
  const [slideContent, setSlideContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  const currentSlideIndex = slides.findIndex((s) => s.id === slideId);
  const currentSlide = slides[currentSlideIndex];
  const previousSlide = currentSlideIndex > 0 ? slides[currentSlideIndex - 1] : null;
  const nextSlide = currentSlideIndex < slides.length - 1 ? slides[currentSlideIndex + 1] : null;

  useEffect(() => {
    const loadSlide = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/slides/${slideId}.html`);
        const html = await response.text();
        setSlideContent(html);
      } catch (error) {
        console.error("Error loading slide:", error);
        setSlideContent("<div class='text-center p-8'>Error loading slide</div>");
      } finally {
        setIsLoading(false);
      }
    };

    if (slideId) {
      loadSlide();
    }
  }, [slideId]);

  if (!currentSlide) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Slide not found</h1>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <Home className="w-4 h-4" />
              Home
            </Button>
          </Link>
          <div className="text-center">
            <h1 className="font-semibold text-slate-900">{currentSlide.title}</h1>
            <p className="text-sm text-slate-500">Slide {currentSlide.number} of {slides.length}</p>
          </div>
          <div className="w-24"></div>
        </div>
      </header>

      {/* Slide Container */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          {isLoading ? (
            <div className="bg-white rounded-lg shadow-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mb-4"></div>
                <p className="text-slate-600">Loading slide...</p>
              </div>
            </div>
          ) : (
            <div
              className="bg-white rounded-lg shadow-2xl overflow-hidden"
              dangerouslySetInnerHTML={{ __html: slideContent }}
            />
          )}
        </div>
      </div>

      {/* Navigation Footer */}
      <footer className="bg-white border-t border-slate-200 sticky bottom-0">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            {previousSlide ? (
              <Link href={`/slides/${previousSlide.id}`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
              </Link>
            ) : (
              <Button variant="outline" size="sm" disabled className="gap-2">
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
            )}
          </div>

          {/* Slide Progress */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {slides.map((slide, index) => (
                <Link key={slide.id} href={`/slides/${slide.id}`}>
                  <button
                    className={`h-2 transition-all ${
                      index === currentSlideIndex
                        ? "w-8 bg-green-600"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                    title={slide.title}
                  />
                </Link>
              ))}
            </div>
            <span className="text-sm text-slate-600 ml-4 whitespace-nowrap">
              {currentSlide.number} / {slides.length}
            </span>
          </div>

          <div>
            {nextSlide ? (
              <Link href={`/slides/${nextSlide.id}`}>
                <Button className="gap-2 bg-green-600 hover:bg-green-700">
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Link href="/">
                <Button className="gap-2 bg-green-600 hover:bg-green-700">
                  Back to Home
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

