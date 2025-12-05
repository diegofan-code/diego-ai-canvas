
import { Code2, Database, Cloud, Brain } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Brain,
      title: "AI/ML Engineering",
      description: "Full ML lifecycle from data prep to deployment and monitoring"
    },
    {
      icon: Cloud,
      title: "Cloud & MLOps",
      description: "GCP, AWS, Docker, Kubernetes, CI/CD, and scalable ML systems"
    },
    {
      icon: Code2,
      title: "Generative AI",
      description: "LangChain, LangGraph, RAG systems, and LLM deployment"
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "ETL pipelines, PySpark, Kafka, real-time data processing"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background pt-24 pb-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-foreground/85 max-w-3xl mx-auto leading-relaxed">
            Machine Learning Engineer passionate about building intelligent systems that solve real-world problems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="animate-slide-in-left">
            <h2 className="text-3xl font-bold mb-8 gradient-text">My Journey</h2>
            <div className="space-y-6">
              <p className="text-foreground/80 leading-relaxed text-lg">
                <strong className="text-primary">5+ years transforming ideas into production-ready AI systems</strong> that deliver measurable business impact. I don't just build models—I architect complete solutions that scale, perform, and drive real results.
              </p>
              
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 rounded-xl border border-primary/20">
                <h4 className="text-xl font-bold mb-4 text-primary">🏆 Proven Track Record</h4>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start">
                    <span className="text-accent mr-2 mt-1">▶</span>
                    <span><strong>Award-winning innovation:</strong> 3rd Place in Technological Innovation for AI document processing platform achieving <strong>95%+ accuracy</strong></span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2 mt-1">▶</span>
                    <span><strong>Enterprise-scale impact:</strong> Led complete ML model migration for major clients using cutting-edge GCP infrastructure</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2 mt-1">▶</span>
                    <span><strong>Framework creator:</strong> Built internal ML framework that streamlined workflows for entire data science teams</span>
                  </li>
                </ul>
              </div>

              <p className="text-foreground/80 leading-relaxed">
                My expertise spans the <strong className="text-primary">complete AI/ML stack</strong>: from Python and cloud architecture to advanced RAG systems with LangChain, production MLOps with Docker/Kubernetes, and real-time data processing with Apache Kafka and PySpark. I've mastered <strong className="text-accent">Google Cloud Platform</strong> to build solutions that don't just work—they excel at scale.
              </p>

              <div className="bg-secondary/20 p-5 rounded-lg border-l-4 border-primary">
                <p className="text-foreground/80 leading-relaxed italic">
                  "What sets me apart? I bridge the gap between cutting-edge research and business reality. My background as a <strong>Financial Analyst</strong> taught me to think strategically about ROI and operational efficiency—skills that make my AI solutions not just technically impressive, but commercially viable."
                </p>
              </div>

              <p className="text-foreground/80 leading-relaxed">
                Whether you need to <strong className="text-primary">deploy your first ML model</strong>, <strong className="text-accent">scale existing AI systems</strong>, or <strong className="text-primary">build next-generation RAG applications</strong>, I bring the technical depth and business acumen to make it happen. I don't just code—I solve problems that matter.
              </p>
              
              <div className="text-center p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg">
                <p className="text-lg font-semibold text-primary mb-2">Ready to turn your AI vision into reality?</p>
                <p className="text-sm text-foreground/70">
                  Explore my work: <a href="https://site-zeta-tawny.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">https://site-zeta-tawny.vercel.app/</a>
                </p>
              </div>
            </div>
          </div>

          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-8 gradient-text">What I Do</h2>
            <div className="grid gap-6">
              {highlights.map((item, index) => (
                <div 
                  key={index}
                  className="card-enhanced flex items-start space-x-4"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 glass-effect rounded-xl flex items-center justify-center bg-primary/10 border border-primary/20">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h4>
                    <p className="text-foreground/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 pt-8 border-t border-border/30">
          <p className="text-muted-foreground">
            Ready to build something amazing together? Let's connect and discuss your next AI project.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
