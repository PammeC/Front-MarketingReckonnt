"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarIcon, Clock } from "lucide-react";

interface SchedulePostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  postId: number;
  postContent: string;
  platform: string;
}

export function SchedulePostDialog({
  open,
  onOpenChange,
  postId,
  postContent,
  platform,
}: SchedulePostDialogProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [hour, setHour] = useState("09");
  const [minute, setMinute] = useState("00");
  const [isScheduling, setIsScheduling] = useState(false);

  const handleSchedule = async () => {
    setIsScheduling(true);

    if (!date) return;

    // Combinar fecha y hora
    const scheduledDateTime = new Date(date);
    scheduledDateTime.setHours(
      Number.parseInt(hour),
      Number.parseInt(minute),
      0
    );

    try {
      // Enviar al backend
      const response = await fetch(`/api/posts/${postId}/schedule`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scheduledAt: scheduledDateTime.toISOString(),
          platform,
        }),
      });

      if (response.ok) {
        console.log("[v0] Post programado exitosamente");
        onOpenChange(false);
        // Aquí podrías agregar un toast de éxito
      }
    } catch (error) {
      console.error("[v0] Error programando post:", error);
    } finally {
      setIsScheduling(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Programar Publicación</DialogTitle>
          <DialogDescription>
            Selecciona la fecha y hora para publicar este contenido
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Vista previa del contenido */}
          <div className="p-3 bg-muted rounded-md">
            <p className="text-sm line-clamp-3">{postContent}</p>
          </div>

          {/* Selector de fecha */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" />
              Fecha de publicación
            </Label>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(date) => date < new Date()}
              className="rounded-md border"
            />
          </div>

          {/* Selector de hora */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Hora de publicación
            </Label>
            <div className="flex gap-2">
              <Select value={hour} onValueChange={setHour}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Hora" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 24 }, (_, i) =>
                    i.toString().padStart(2, "0")
                  ).map((h) => (
                    <SelectItem key={h} value={h}>
                      {h}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <span className="flex items-center">:</span>

              <Select value={minute} onValueChange={setMinute}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Minuto" />
                </SelectTrigger>
                <SelectContent>
                  {["00", "15", "30", "45"].map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Resumen */}
          <div className="p-3 bg-primary/5 rounded-md border border-primary/20">
            <p className="text-sm font-medium">Publicación programada para:</p>
            <p className="text-sm text-muted-foreground mt-1">
              {date?.toLocaleDateString("es-ES", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              a las {hour}:{minute}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isScheduling}
          >
            Cancelar
          </Button>
          <Button onClick={handleSchedule} disabled={isScheduling || !date}>
            {isScheduling ? "Programando..." : "Programar Publicación"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
