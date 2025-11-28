"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ImageIcon, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ContentGenerator() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt || !platform) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
      return;
    }

    setGenerating(true);

    // Simular llamada al backend
    try {
      const response = await fetch("/api/content/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, platform }),
      });

      const data = await response.json();
      setGeneratedContent(data);

      toast({
        title: "Contenido generado",
        description: "El contenido ha sido generado exitosamente",
      });
    } catch (error) {
      // Contenido de demostración si no hay backend
      setTimeout(() => {
        setGeneratedContent({
          text: "🚀 Descubre cómo la IA está transformando el marketing digital. Nuestra nueva herramienta te ayuda a crear contenido de calidad en segundos.\n\n#MarketingDigital #IA #Innovación",
          imageUrl: "/digital-marketing-ai-concept.jpg",
          hashtags: ["#MarketingDigital", "#IA", "#Innovación"],
        });
        setGenerating(false);
      }, 2000);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Generador de Contenido con IA
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="platform">Plataforma</Label>
          <Select value={platform} onValueChange={setPlatform}>
            <SelectTrigger id="platform">
              <SelectValue placeholder="Selecciona una plataforma" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="facebook">Facebook</SelectItem>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="linkedin">LinkedIn</SelectItem>
              <SelectItem value="twitter">Twitter/X</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="prompt">Descripción del contenido</Label>
          <Textarea
            id="prompt"
            placeholder="Ej: Promoción de nuevo producto, tips de marketing digital, anuncio de evento..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
          />
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleGenerate}
            disabled={generating}
            className="gap-2"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generando...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generar Contenido
              </>
            )}
          </Button>
          <Button variant="outline" className="gap-2 bg-transparent">
            <ImageIcon className="w-4 h-4" />
            Generar Imagen
          </Button>
        </div>

        {generatedContent && (
          <div className="mt-6 p-4 border border-border rounded-lg bg-muted/30">
            <div className="flex items-center justify-between mb-3">
              <Badge variant="secondary">Contenido generado</Badge>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Editar
                </Button>
                <Button size="sm">Aprobar y Programar</Button>
              </div>
            </div>

            <p className="text-sm mb-4 whitespace-pre-wrap">
              {generatedContent.text}
            </p>

            {generatedContent.imageUrl && (
              <img
                src={generatedContent.imageUrl || "/placeholder.svg"}
                alt="Generated content"
                className="w-full rounded-lg mb-4"
              />
            )}

            <div className="flex gap-2 flex-wrap">
              {generatedContent.hashtags?.map((tag: string, i: number) => (
                <Badge key={i} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
