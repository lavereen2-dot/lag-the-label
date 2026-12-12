
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">

      <nav className="flex items-center justify-between px-6 py-6 border-b border-white/10">
        <h2 className="text-xl font-black tracking-widest">
          LA G <span className="text-amber-400">THE LABEL</span>
        </h2>
        <a href="#music" className="text-sm text-amber-400">
          EXPLORE
        </a>
      </nav>

      <section className="min-h-[75vh] flex flex-col justify-center items-center text-center px-6 py-24">
        <p className="text-amber-400 tracking-[0.4em] text-sm mb-6">
          INDEPENDENT MUSIC • FASHION • CULTURE
        </p>
        <h1 className="text-6xl md:text-8xl font-black tracking-tight">
          LA G
        </h1>
        <h2 className="text-2xl md:text-4xl font-bold mt-3">
          THE LABEL
        </h2>
        <p className="text-gray-400 max-w-lg mt-6 leading-7">
          More than music. More than a movement.
          This is the home of the next generation.
        </p>
        <a href="#music" className="mt-10 bg-amber-400 text-black font-bold px-10 py-4 rounded-sm">
          DISCOVER THE MUSIC
        </a>
      </section>

      <section id="music" className="px-6 py-20 bg-[#111]">
        <p className="text-amber-400 text-sm tracking-widest">THE SOUND</p>
        <h2 className="text-4xl font-black mt-3 mb-8">MUSIC</h2>

        <div className="border border-white/10 p-6 rounded-lg max-w-xl">
          <p className="text-gray-400 text-sm">AVAILABLE RELEASE</p>
          <h3 className="text-3xl font-bold mt-3">Alone</h3>
          <p className="text-gray-400 mt-2">
            An honest sound. A real story.
          </p>
          <p className="text-amber-400 text-2xl font-bold mt-5">
            $2.99
          </p>
          <a href="#contact" className="inline-block mt-5 bg-amber-400 text-black font-bold px-8 py-3">
            PURCHASE INQUIRY
          </a>
        </div>
        <p className="text-gray-500 text-xs mt-4">
          Direct music checkout will be connected before sales launch.
        </p>
      </section>

      <section id="clothing" className="px-6 py-24 text-center">
        <p className="text-amber-400 tracking-widest text-sm">
          THE CLOTHING MOVEMENT
        </p>
        <h2 className="text-5xl font-black mt-4">CMS</h2>
        <h3 className="text-xl tracking-widest mt-2">
          CHASING MONEY STRICTLY
        </h3>
        <p className="text-gray-400 max-w-md mx-auto mt-6">
          A lifestyle. A mindset. A movement.
          Welcome to CMS.
        </p>
        <p className="text-amber-400 mt-8 font-bold">
          COMING SOON
        </p>
      </section>

      <section id="booking" className="px-6 py-24 bg-[#111] text-center">
        <p className="text-amber-400 tracking-widest text-sm">
          LIVE PERFORMANCES
        </p>
        <h2 className="text-4xl font-black mt-4">
          BOOK LA G
        </h2>
        <p className="text-gray-400 max-w-md mx-auto mt-5">
          For shows, performances, appearances and
          professional booking opportunities.
        </p>
        <a href="#contact" className="inline-block mt-8 border border-amber-400 text-amber-400 px-10 py-4 font-bold">
          BOOKING INQUIRIES
        </a>
      </section>

      <section id="contact" className="px-6 py-20 text-center">
        <h2 className="text-3xl font-black">CONNECT WITH LA G</h2>
        <p className="text-gray-400 mt-4">
          Music. Business. Opportunities.
        </p>
        <p className="text-amber-400 mt-6">
         For artist bookings, email lavereen2@gmail.com.
        </p>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <p className="font-bold tracking-widest">LA G THE LABEL</p>
        <p className="text-gray-500 text-xs mt-3">
          © {new Date().getFullYear()} LA G THE LABEL. All rights reserved.
        </p>
        <p className="text-gray-600 text-xs mt-2">
          CMS — CHASING MONEY STRICTLY
        </p>
      </footer>

    </main>
  )
}
