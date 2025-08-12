import Image from "next/image"
import heroImg from "@assets/shoe-1.png"
import { ChevronsUpDownIcon } from "lucide-react"

export function Hero() {
  return (
    <div className="flex w-full items-center gap-8 px-5 py-5 sm:px-8 md:px-20 lg:px-24">
      <div className="hidden lg:block">
        <h1 className="from-foreground to-muted bg-gradient-to-b bg-clip-text text-8xl font-bold text-transparent">
          JUST
          <br />
          DO
          <br />
          IT.
        </h1>
      </div>

      <div className="relative flex w-full flex-1 flex-col items-center">
        <Image
          priority
          src={heroImg}
          draggable={false}
          alt="Nike Shoe"
          width={600}
          className="pointer-events-none -rotate-20 object-contain"
        />
        <div className="from-gradient via-background to-background absolute top-2/3 left-[55%] -z-1 shrink-0 -translate-x-1/2 -translate-y-1/2 bg-radial to-0% md:size-180" />
        <div className="from-background absolute -bottom-8 h-12 w-[80%] rounded-[50%] bg-radial-[at_0%]" />
        <div className="border-gradient absolute -bottom-14 flex h-8 w-[70%] items-center justify-center rounded-[50%] border-b">
          <span className="bg-primary text-primary-foreground absolute top-[63.3%] flex size-6 items-center justify-center rounded-full">
            <ChevronsUpDownIcon className="size-4" />
          </span>
        </div>
      </div>

      <div className="from-foreground to-gradient ml-auto bg-gradient-to-b bg-clip-text text-transparent">
        <h1 className="text-4xl font-semibold whitespace-nowrap">
          NIKE AIR MAX PRO
        </h1>
        <h3 className="text-xl font-medium whitespace-nowrap">PRE ORDER</h3>
        <h3 className="text-3xl font-semibold whitespace-nowrap">$199.99</h3>
      </div>
    </div>
  )
}
