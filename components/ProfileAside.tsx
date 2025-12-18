"use client";

import { Card } from "@/components/ui/card";
import { AuroraText } from "@/components/ui/aurora-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProfileAsideProps {
  userName: string;
}

export function ProfileAside({ userName }: ProfileAsideProps) {
  const customColors = [
    "purple",
    "deeppink",
    "fuchsia",
    "yellow",
    "gold",
    "yellow",
    "fuchsia",
    "deeppink",
    "purple",
  ];

  return (
    <>
      {/* Desktop Version */}
      <aside className="fixed right-8 top-32 w-80 hidden 2xl:block">
        <Card className="p-6 backdrop-blur-md bg-background/80 border-primary/20 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent">
              <AuroraText speed={1} colors={customColors}>
                {userName}
              </AuroraText>
            </h2>
            <div className="h-5 w-5 rounded-full bg-green-500 animate-pulse" />
          </div>

          <ShimmerButton className="w-full">Ver perfil completo</ShimmerButton>
        </Card>
      </aside>

      {/* Mobile/Tablet Version (Dropdown) */}
      <div className="fixed right-4 top-24 2xl:hidden z-50">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-md border border-primary/20 shadow-lg hover:bg-secondary/50 transition-all group">
              <h3 className="text-xl font-semibold">
                <AuroraText speed={1} colors={customColors}>
                  {userName}
                </AuroraText>
              </h3>
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72 p-4">
            <DropdownMenuLabel className="text-center text-lg font-bold">
              <AuroraText speed={1} colors={customColors}>
                {userName}
              </AuroraText>
            </DropdownMenuLabel>
            <div className="pt-2">
              <ShimmerButton className="w-full h-9 text-sm">
                Ver perfil completo
              </ShimmerButton>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
}
