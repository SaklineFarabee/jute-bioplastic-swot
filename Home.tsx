import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, TrendingUp, Target, AlertCircle, ChevronRight, Globe, Users, Zap } from "lucide-react";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

const slides = [
  { id: "title_slide", title: "The Green Revolution in Packaging", subtitle: "Title Slide", icon: "🎯" },
  { id: "intro_problem_solution", title: "The Global Plastic Crisis", subtitle: "Problem Statement", icon: "⚠️" },
  { id: "intro_problem_solution_cont", title: "Jute Bioplastic: The Solution", subtitle: "Solution Overview", icon: "✅" },
  { id: "swot_overview", title: "Strategic Framework", subtitle: "SWOT Overview", icon: "📊" },
  { id: "strengths_analysis", title: "Strengths Analysis", subtitle: "Competitive Advantages", icon: "💪" },
  { id: "weaknesses_analysis", title: "Weaknesses Analysis", subtitle: "Technical Challenges", icon: "🔧" },
  { id: "opportunities_analysis", title: "Opportunities Analysis", subtitle: "Market Growth Drivers", icon: "🚀" },
  { id: "threats_analysis", title: "Threats Analysis", subtitle: "Competitive Risks", icon: "⚡" },
  { id: "strategic_imperatives", title: "Strategic Imperatives", subtitle: "Path Forward", icon: "🎯" },
  { id: "recommendations", title: "Implementation Strategy", subtitle: "Three Pillars to Scale", icon: "🏗️" },
  { id: "conclusion_cta", title: "Investment Opportunity", subtitle: "Conclusion & Call to Action", icon: "💰" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">Jute Bioplastic</h1>
              <p className="text-xs text-slate-500">SWOT Analysis</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#overview" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Overview</a>
            <a href="#slides" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Slides</a>
            <a href="#insights" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Insights</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
              Sustainable Packaging Innovation
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              The Green Revolution in Packaging
            </h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Comprehensive SWOT analysis of eco-friendly polythene bags made from processed jute fibre. Explore strategic opportunities, competitive advantages, and the path to market dominance in sustainable packaging.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/slides/title_slide" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white w-full sm:w-auto">
                  Start Presentation
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="#slides">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View All Slides
                </Button>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="border-emerald-200 bg-emerald-50">
              <CardHeader className="pb-3">
                <TrendingUp className="w-8 h-8 text-emerald-600 mb-2" />
                <CardTitle className="text-sm">Market Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-emerald-700">$6.5B</p>
                <p className="text-xs text-slate-600">by 2033</p>
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader className="pb-3">
                <Target className="w-8 h-8 text-blue-600 mb-2" />
                <CardTitle className="text-sm">Biodegradable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-blue-700">3-4M</p>
                <p className="text-xs text-slate-600">decomposition</p>
              </CardContent>
            </Card>
            <Card className="border-amber-200 bg-amber-50">
              <CardHeader className="pb-3">
                <Leaf className="w-8 h-8 text-amber-600 mb-2" />
                <CardTitle className="text-sm">Renewable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-amber-700">100%</p>
                <p className="text-xs text-slate-600">plant-based</p>
              </CardContent>
            </Card>
            <Card className="border-purple-200 bg-purple-50">
              <CardHeader className="pb-3">
                <AlertCircle className="w-8 h-8 text-purple-600 mb-2" />
                <CardTitle className="text-sm">Regulated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-purple-700">Global</p>
                <p className="text-xs text-slate-600">plastic bans</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">About This Analysis</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <Globe className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Comprehensive SWOT</h3>
                <p className="text-slate-300">In-depth analysis of Strengths, Weaknesses, Opportunities, and Threats in the jute bioplastic market landscape.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <TrendingUp className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Market Insights</h3>
                <p className="text-slate-300">Real market data, regulatory drivers, and strategic recommendations for scaling sustainable packaging production.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Zap className="w-8 h-8 text-emerald-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Actionable Strategy</h3>
                <p className="text-slate-300">Clear implementation roadmap for investors, business partners, educators, and policy makers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slides Section */}
      <section id="slides" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Presentation Slides</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Navigate through 11 comprehensive slides covering the complete SWOT analysis, strategic insights, and implementation recommendations.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {slides.map((slide, index) => (
            <a key={slide.id} href={`/slides/${slide.id}`} target="_blank" rel="noopener noreferrer">
              <Card className="h-full hover:shadow-lg hover:border-emerald-300 transition-all cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-4xl">{slide.icon}</span>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Slide {index + 1}</span>
                  </div>
                  <CardTitle className="group-hover:text-emerald-600 transition">{slide.title}</CardTitle>
                  <CardDescription>{slide.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-emerald-600 text-sm font-semibold group-hover:translate-x-1 transition">
                    View Slide
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </section>

      {/* Key Metrics Section */}
      <section id="insights" className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Key Market Insights</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg border border-slate-200">
              <div className="text-5xl font-bold text-emerald-600 mb-2">5T</div>
              <p className="text-slate-600 font-medium">Single-use plastic bags produced annually worldwide</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg border border-slate-200">
              <div className="text-5xl font-bold text-emerald-600 mb-2">400+</div>
              <p className="text-slate-600 font-medium">Years for conventional plastic to decompose</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg border border-slate-200">
              <div className="text-5xl font-bold text-emerald-600 mb-2">3-4M</div>
              <p className="text-slate-600 font-medium">Months for jute bioplastic to decompose</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg border border-slate-200">
              <div className="text-5xl font-bold text-emerald-600 mb-2">$6.5B</div>
              <p className="text-slate-600 font-medium">Projected market size by 2033</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-green-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Explore the Opportunity?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Dive into the comprehensive SWOT analysis and discover the strategic opportunity in sustainable packaging innovation.
          </p>
          <a href="/slides/title_slide" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-slate-100 font-semibold">
              Start the Presentation
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="container mx-auto px-4 py-20">
        <ContactForm />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

