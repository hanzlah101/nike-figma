"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "motion/react"
import { SearchIcon, ShoppingCartIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <>
      <div className="from-gradient via-background to-background fixed -top-0 -left-0 -z-1 size-100 shrink-0 -translate-x-3/5 -translate-y-3/5 bg-radial md:size-200" />
      <div className="from-gradient/80 via-background to-background fixed -top-0 -right-0 -z-1 size-100 shrink-0 translate-x-1/2 -translate-y-1/2 bg-radial md:size-200" />
      <header className="grid w-full grid-cols-2 items-center justify-between border-b px-5 py-4 sm:px-8 md:px-20 lg:grid-cols-3 lg:px-24">
        <Link href="/">
          <svg
            viewBox="0 0 24 24"
            className="size-12"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="currentColor"
              d="M24 7.8L6.442 15.276q-2.184.925-3.668.925q-1.68 0-2.437-1.177q-.475-.756-.28-1.918q.196-1.162 1.036-2.478q.7-1.065 2.297-2.8a6.1 6.1 0 0 0-.784 1.848q-.42 1.792.756 2.632q.56.392 1.54.392q.783 0 1.764-.252z"
            />
          </svg>
        </Link>

        <Categories />

        <div className="flex items-center justify-end gap-4">
          <div className="bg-input/40 flex h-9 w-full max-w-50 items-center rounded-full pl-3 shadow-xs">
            <SearchIcon className="size-4 shrink-0 opacity-85" />
            <input
              placeholder="Search"
              className="placeholder:text-muted-foreground h-full border-0 bg-transparent pr-4 pl-2 text-sm outline-none"
            />
          </div>
          <Button
            size="icon"
            variant="secondary"
            className="bg-input/40 rounded-full"
          >
            <ShoppingCartIcon className="opacity-85" />
          </Button>
        </div>
      </header>
    </>
  )
}

const CATEGORIES = ["MEN", "WOMEN", "KIDS", "SNKR"]
function Categories() {
  const [hovered, setHovered] = useState(CATEGORIES[0])

  return (
    <div className="mx-auto hidden w-full items-center justify-between text-lg font-medium lg:flex">
      {CATEGORIES.map((category) => {
        const isActive = hovered === category
        return (
          <button
            key={category}
            onMouseEnter={() => {
              if (hovered !== category) setHovered(category)
            }}
            className={cn("relative h-full py-2", {
              "font-bold": isActive
            })}
          >
            {category}
            {isActive && (
              <motion.div
                layoutId="indicator"
                className="bg-foreground absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
