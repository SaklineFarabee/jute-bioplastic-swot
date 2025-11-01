import { Leaf, Mail, Linkedin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-400" />
              Jute Bioplastic SWOT
            </h3>
            <p className="text-sm">Comprehensive analysis of eco-friendly packaging innovation and market opportunity.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="text-sm space-y-2">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/#overview" className="hover:text-white transition">Overview</a></li>
              <li><a href="/#slides" className="hover:text-white transition">Presentation</a></li>
              <li><a href="/#contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Key Slides</h3>
            <ul className="text-sm space-y-2">
              <li><a href="/slides/strengths_analysis" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Strengths</a></li>
              <li><a href="/slides/opportunities_analysis" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Opportunities</a></li>
              <li><a href="/slides/recommendations" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Recommendations</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="text-sm space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <a href="mailto:saklinefarabee@yahoo.com" className="hover:text-white transition">saklinefarabee@yahoo.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-emerald-400" />
                <a href="https://www.linkedin.com/in/sakline-fahad-farabee-2025-" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Sakline Fahad Farabee</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-center md:text-left">&copy; 2024 Jute Bioplastic SWOT Analysis. All rights reserved.</p>
            <div className="text-sm text-center">
              <p className="font-semibold text-white mb-1">Created by</p>
              <p>Sakline Fahad Farabee</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

