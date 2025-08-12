import { Header } from "@/components/header"
import { Hero } from "@/components/hero"

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col">
      <Header />
      <Hero />
    </main>
  )
}
