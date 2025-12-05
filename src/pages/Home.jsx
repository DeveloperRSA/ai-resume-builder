import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, Plus, Sparkles, Shield, Target, Download, 
  ArrowRight, CheckCircle2, Palette, Clock, Trash2
} from "lucide-react";
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Content",
    description: "Generate professional descriptions and achievements with smart suggestions",
    color: "text-violet-600",
    bg: "bg-violet-50"
  },
  {
    icon: Shield,
    title: "ATS Optimization",
    description: "Ensure your resume passes applicant tracking systems with our compatibility checker",
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  {
    icon: Target,
    title: "Job Matching",
    description: "Compare your resume against job descriptions and get tailored recommendations",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: Palette,
    title: "Beautiful Templates",
    description: "Choose from modern, classic, and creative designs with full customization",
    color: "text-pink-600",
    bg: "bg-pink-50"
  },
  {
    icon: Download,
    title: "Multiple Exports",
    description: "Download your resume in PDF, DOCX, or HTML format for any application",
    color: "text-amber-600",
    bg: "bg-amber-50"
  },
  {
    icon: CheckCircle2,
    title: "Smart Feedback",
    description: "Our system learns from your edits to provide better suggestions over time",
    color: "text-cyan-600",
    bg: "bg-cyan-50"
  }
];

export default function Home() {
  const { data: resumes, isLoading } = useQuery({
    queryKey: ['resumes'],
    queryFn: () => base44.entities.Resume.list('-updated_date', 10)
  });

  const deleteResume = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this resume?')) {
      await base44.entities.Resume.delete(id);
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-slate-800" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Badge className="bg-white/10 text-white border-white/20 mb-6">
              <Sparkles className="w-3 h-3 mr-1" /> AI-Powered Resume Builder
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Create Professional Resumes<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                That Get You Hired
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Build ATS-optimized resumes with AI-powered content suggestions, 
              beautiful templates, and job matching analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={createPageUrl('ResumeBuilder')}>
                <Button size="lg" className="gap-2 bg-white text-slate-900 hover:bg-slate-100 w-full sm:w-auto">
                  <Plus className="w-5 h-5" />
                  Create New Resume
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="gap-2 border-white/30 text-white hover:bg-white/10 w-full sm:w-auto">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Land Your Dream Job
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our AI-powered platform helps you create resumes that stand out and get past ATS systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 h-full bg-white/80 backdrop-blur">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* My Resumes Section */}
      <section className="py-20 px-4 bg-slate-50/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">My Resumes</h2>
              <p className="text-slate-600">Continue editing or create a new resume</p>
            </div>
            <Link to={createPageUrl('ResumeBuilder')}>
              <Button className="gap-2 bg-slate-800 hover:bg-slate-900">
                <Plus className="w-4 h-4" /> New Resume
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="h-6 bg-slate-200 rounded w-3/4 mb-4" />
                    <div className="h-4 bg-slate-100 rounded w-1/2 mb-2" />
                    <div className="h-4 bg-slate-100 rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : resumes?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <Link key={resume.id} to={createPageUrl('ResumeBuilder') + `?id=${resume.id}`}>
                  <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group bg-white/80 backdrop-blur">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-slate-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-slate-900 group-hover:text-slate-700">
                              {resume.title || 'Untitled Resume'}
                            </h3>
                            <p className="text-sm text-slate-500">
                              {resume.personal_info?.full_name || 'No name set'}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={(e) => deleteResume(resume.id, e)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Clock className="w-3 h-3" />
                          {format(new Date(resume.updated_date), 'MMM d, yyyy')}
                        </div>
                        {resume.ats_score && (
                          <Badge variant="outline" className={`text-xs ${
                            resume.ats_score >= 80 ? 'text-emerald-600 border-emerald-200' :
                            resume.ats_score >= 60 ? 'text-amber-600 border-amber-200' :
                            'text-red-600 border-red-200'
                          }`}>
                            ATS: {resume.ats_score}%
                          </Badge>
                        )}
                      </div>
                      
                      <div className="mt-3 flex gap-2">
                        <Badge variant="secondary" className="text-xs bg-slate-100">
                          {resume.template || 'modern'}
                        </Badge>
                        {resume.target_role && (
                          <Badge variant="secondary" className="text-xs bg-violet-50 text-violet-700">
                            {resume.target_role}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="border-0 shadow-sm bg-white/80 backdrop-blur">
              <CardContent className="py-16 text-center">
                <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-700 mb-2">No resumes yet</h3>
                <p className="text-slate-500 mb-6">Create your first professional resume in minutes</p>
                <Link to={createPageUrl('ResumeBuilder')}>
                  <Button className="gap-2 bg-slate-800 hover:bg-slate-900">
                    <Plus className="w-4 h-4" /> Create Resume
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Ready to Create Your Perfect Resume?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Join thousands of job seekers who have landed their dream jobs with our AI-powered resume builder.
          </p>
          <Link to={createPageUrl('ResumeBuilder')}>
            <Button size="lg" className="gap-2 bg-slate-800 hover:bg-slate-900">
              <Sparkles className="w-5 h-5" />
              Get Started for Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto text-center text-slate-500 text-sm">
          <p>© 2024 Resume Builder. Create professional resumes with AI assistance.</p>
        </div>
      </footer>
    </div>
  );
}