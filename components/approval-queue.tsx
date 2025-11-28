"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  XCircle,
  Edit,
  Facebook,
  Instagram,
  Linkedin,
  CalendarIcon,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";
import { SchedulePostDialog } from "./schedule-post-dialog";

const posts = [
  {
    id: 1,
    platform: "linkedin",
    text: "Nuevas tendencias en marketing digital 2024. Descubre cómo la IA está cambiando el juego...",
    status: "pending",
    createdAt: "Hace 2 horas",
    image: "/marketing-trends.png",
  },
  {
    id: 2,
    platform: "instagram",
    text: "✨ Transforma tu estrategia de contenido con IA #Marketing #Tech",
    status: "pending",
    createdAt: "Hace 4 horas",
    image: "/ai-technology-concept.png",
  },
  {
    id: 3,
    platform: "facebook",
    text: "¡Únete a nuestro webinar gratuito sobre automatización de marketing! 🚀",
    status: "pending",
    createdAt: "Hace 6 horas",
    image: null,
  },
];

const platformIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
};

export function ApprovalQueue() {
  const [scheduleDialog, setScheduleDialog] = useState<{
    open: boolean;
    postId: number | null;
    postContent: string;
    platform: string;
  }>({
    open: false,
    postId: null,
    postContent: "",
    platform: "",
  });

  const handleApprove = async (postId: number) => {
    // Llamada al backend
    await fetch(`/api/posts/${postId}/approve`, { method: "POST" });
    console.log("Aprobado:", postId);
  };

  const handleReject = async (postId: number) => {
    // Llamada al backend
    await fetch(`/api/posts/${postId}/reject`, { method: "POST" });
    console.log("Rechazado:", postId);
  };

  const handleSchedule = (post: {
    id: number;
    text: string;
    platform: string;
  }) => {
    setScheduleDialog({
      open: true,
      postId: post.id,
      postContent: post.text,
      platform: post.platform,
    });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Cola de Aprobación</CardTitle>
          <CardDescription>
            Revisa y aprueba el contenido generado antes de publicar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px] pr-4">
            <div className="space-y-4">
              {posts.map((post) => {
                const PlatformIcon =
                  platformIcons[post.platform as keyof typeof platformIcons];

                return (
                  <div
                    key={post.id}
                    className="border border-border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <PlatformIcon className="w-5 h-5" />
                        <Badge variant="secondary" className="capitalize">
                          {post.platform}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {post.createdAt}
                        </span>
                      </div>
                      <Badge variant="outline">Pendiente</Badge>
                    </div>

                    {post.image && (
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt="Post preview"
                        className="w-full h-32 object-cover rounded-md"
                      />
                    )}

                    <p className="text-sm">{post.text}</p>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-2 bg-transparent"
                        onClick={() => handleApprove(post.id)}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Aprobar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-2 bg-transparent"
                        onClick={() => handleReject(post.id)}
                      >
                        <XCircle className="w-4 h-4" />
                        Rechazar
                      </Button>
                      <Button size="sm" variant="ghost" className="gap-2">
                        <Edit className="w-4 h-4" />
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="default"
                        className="gap-2 ml-auto"
                        onClick={() => handleSchedule(post)}
                      >
                        <CalendarIcon className="w-4 h-4" />
                        Programar
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {scheduleDialog.postId && (
        <SchedulePostDialog
          open={scheduleDialog.open}
          onOpenChange={(open) =>
            setScheduleDialog({ ...scheduleDialog, open })
          }
          postId={scheduleDialog.postId}
          postContent={scheduleDialog.postContent}
          platform={scheduleDialog.platform}
        />
      )}
    </>
  );
}
