import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Palette, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean, minimalist design with accent colors',
    preview: 'bg-gradient-to-br from-slate-100 to-slate-200'
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional, professional layout',
    preview: 'bg-gradient-to-br from-stone-100 to-stone-200'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold design for creative industries',
    preview: 'bg-gradient-to-br from-violet-100 to-pink-100'
  }
];

const COLOR_PRESETS = [
  { value: '#1e293b', label: 'Slate', bg: 'bg-slate-800' },
  { value: '#0f172a', label: 'Navy', bg: 'bg-slate-900' },
  { value: '#7c3aed', label: 'Violet', bg: 'bg-violet-600' },
  { value: '#0891b2', label: 'Cyan', bg: 'bg-cyan-600' },
  { value: '#059669', label: 'Emerald', bg: 'bg-emerald-600' },
  { value: '#dc2626', label: 'Red', bg: 'bg-red-600' }
];

const FONT_OPTIONS = [
  { value: 'inter', label: 'Inter (Modern)' },
  { value: 'georgia', label: 'Georgia (Classic)' },
  { value: 'helvetica', label: 'Helvetica (Clean)' },
  { value: 'poppins', label: 'Poppins (Friendly)' }
];

export default function TemplateSelector({ template, settings, onTemplateChange, onSettingsChange }) {
  return (
    <Card className="border-0 shadow-sm bg-white/80 backdrop-blur">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Palette className="w-5 h-5 text-slate-600" />
          Template & Style
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label className="text-sm font-medium text-slate-700 mb-3 block">Choose Template</Label>
          <div className="grid grid-cols-3 gap-4">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => onTemplateChange(t.id)}
                className={cn(
                  "relative p-4 rounded-xl border-2 transition-all text-left",
                  template === t.id 
                    ? "border-slate-800 bg-slate-50" 
                    : "border-slate-200 hover:border-slate-300"
                )}
              >
                {template === t.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-slate-800 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
                <div className={cn("w-full h-20 rounded-lg mb-3", t.preview)}>
                  <div className="p-2 space-y-1">
                    <div className="h-2 w-12 bg-slate-400/50 rounded" />
                    <div className="h-1.5 w-16 bg-slate-300/50 rounded" />
                    <div className="h-1 w-full bg-slate-200/50 rounded mt-2" />
                    <div className="h-1 w-3/4 bg-slate-200/50 rounded" />
                  </div>
                </div>
                <h4 className="font-medium text-slate-900">{t.name}</h4>
                <p className="text-xs text-slate-500 mt-1">{t.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label className="text-sm font-medium text-slate-700 mb-3 block">Accent Color</Label>
            <div className="flex gap-2">
              {COLOR_PRESETS.map((color) => (
                <button
                  key={color.value}
                  onClick={() => onSettingsChange({ ...settings, primary_color: color.value })}
                  className={cn(
                    "w-8 h-8 rounded-full transition-transform hover:scale-110",
                    color.bg,
                    settings?.primary_color === color.value && "ring-2 ring-offset-2 ring-slate-400"
                  )}
                  title={color.label}
                />
              ))}
              <div className="relative">
                <Input
                  type="color"
                  value={settings?.primary_color || '#1e293b'}
                  onChange={(e) => onSettingsChange({ ...settings, primary_color: e.target.value })}
                  className="w-8 h-8 p-0 border-0 rounded-full cursor-pointer overflow-hidden"
                />
              </div>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-slate-700 mb-3 block">Font Style</Label>
            <Select 
              value={settings?.font_family || 'inter'} 
              onValueChange={(v) => onSettingsChange({ ...settings, font_family: v })}
            >
              <SelectTrigger className="border-slate-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FONT_OPTIONS.map((font) => (
                  <SelectItem key={font.value} value={font.value}>{font.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}