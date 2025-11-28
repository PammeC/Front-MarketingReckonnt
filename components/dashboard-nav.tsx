"use client";

import {
  Sparkles,
  Calendar,
  CheckCircle,
  Settings,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Image from "next/image";

export function DashboardNav() {
  return (
    <nav className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <Image
                src="/pullnova-logo.png"
                alt="Pullnova Logo"
                width={40}
                height={40}
                className="object-contain"
              />
              <span className="font-bold text-xl">PULLNOVA</span>
            </div>
            {/*
            <div className="hidden md:flex items-center gap-1">
              <Button variant="ghost" size="sm" className="gap-2">
                <Sparkles className="w-4 h-4" />
                Generar
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <Calendar className="w-4 h-4" />
                Calendario
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <CheckCircle className="w-4 h-4" />
                Aprobaciones
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </Button>
            </div>
            */}
          </div>

          <div className="flex items-center gap-3">
            {/* Comentamos el ícono de configuración */}
            {/* Comentamos el ícono de configuración */}
            {/* <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button> */}

            {/* Comentamos el avatar con las iniciales MK */}
            {/*
            <Avatar>
              <AvatarFallback>MK</AvatarFallback>
            </Avatar>
            */}
          </div>
        </div>
      </div>
    </nav>
  );
}
