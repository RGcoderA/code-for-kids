import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Illustration } from '@/components/ui/Illustration'
import { useAuth } from '@/context/AuthContext'

export function LandingPage() {
  const { continueAsGuest, loginAsDemoTester, user } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-14">
      <section className="relative overflow-hidden rounded-[2.5rem] border-2 border-teal/30 bg-gradient-to-br from-navy via-midnight to-steel px-6 py-10 md:px-12 md:py-14 shadow-xl">
        <div className="absolute -right-8 top-6 h-48 w-48 rounded-full bg-aqua/15 blur-3xl" />
        <div className="absolute bottom-0 left-8 h-36 w-36 rounded-full bg-teal/20 blur-2xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-pop">
            <Illustration
              name="brandLogo"
              alt="Code for Kids"
              className="h-24 w-auto md:h-28 mb-5"
            />
            <h1 className="text-2xl md:text-4xl font-extrabold text-white leading-snug">
              Learn real Python with colourful blocks
            </h1>
            <p className="mt-4 text-lg text-teal font-semibold max-w-xl">
              Drag blocks, see Python appear, press Run, and watch your ideas come alive — right in
              the browser.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {user ? (
                <Link to="/studio">
                  <Button size="lg" variant="accent">
                    Open Coding Studio <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button size="lg" variant="accent">
                      Start learning <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => {
                      continueAsGuest('Explorer')
                      navigate('/studio')
                    }}
                  >
                    Try as guest
                  </Button>
                  <Button
                    size="lg"
                    variant="mint"
                    onClick={() => {
                      loginAsDemoTester()
                      navigate('/dashboard')
                    }}
                  >
                    Demo tester (full access)
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="relative flex justify-center animate-float">
            <Illustration
              name="kidCoder"
              alt="Excited kid coding on a laptop"
              className="w-56 md:w-72 lg:w-80"
            />
            <Illustration
              name="stars"
              alt=""
              decorative
              className="absolute -top-2 -right-2 w-20 md:w-28 opacity-95"
            />
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          {
            art: 'blocks' as const,
            title: 'Drag & drop',
            text: 'Snap colourful blocks together like puzzle pieces — no scary blank page.',
          },
          {
            art: 'pythonLogo' as const,
            title: 'Real Python',
            text: 'Every block becomes real Python. Run it safely in your browser with Pyodide.',
          },
          {
            art: 'badge' as const,
            title: 'Levels & badges',
            text: 'Earn XP, coins, and badges as you climb eight progressive learning levels.',
          },
        ].map((item, i) => (
          <Card
            key={item.title}
            hover
            className="p-6 animate-pop text-center md:text-left"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <Illustration name={item.art} alt="" decorative className="mx-auto md:mx-0 h-28 w-auto mb-3" />
            <h2 className="font-display text-xl text-navy">{item.title}</h2>
            <p className="mt-2 text-steel font-semibold">{item.text}</p>
          </Card>
        ))}
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <Card className="p-6 flex flex-col sm:flex-row items-center gap-5 overflow-hidden">
          <Illustration name="laptopStudio" alt="Laptop showing blocks and console" className="w-44 shrink-0" />
          <div>
            <h2 className="font-display text-xl text-navy">Your coding studio</h2>
            <p className="mt-2 text-steel font-semibold">
              Blocks on the left, Python in the middle, results in the console — all in one friendly
              workspace.
            </p>
            <Link to="/studio" className="inline-block mt-4">
              <Button variant="accent" size="sm">
                Try the studio <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>

        <Card className="p-6 flex flex-col sm:flex-row items-center gap-5 overflow-hidden">
          <Illustration name="rocket" alt="Rocket blasting off" className="w-36 shrink-0" />
          <div>
            <h2 className="font-display text-xl text-navy">Launch challenges</h2>
            <p className="mt-2 text-steel font-semibold">
              Solve puzzles, unlock levels, and celebrate wins with stars, trophies, and badges.
            </p>
            <Link to="/challenges" className="inline-block mt-4">
              <Button variant="mint" size="sm">
                See challenges <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      <Card className="mt-10 p-6 flex flex-col md:flex-row gap-4 items-center">
        <Illustration name="gradCap" alt="" decorative className="h-20 w-auto shrink-0" />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-teal shrink-0" />
            <h2 className="font-display text-xl text-navy">Built for young learners</h2>
          </div>
          <p className="text-steel font-semibold mt-1">
            Python runs in an isolated Web Worker with timeouts and friendly error messages. No
            public profiles or student chat.
          </p>
        </div>
        <Link to="/courses" className="md:ml-auto shrink-0">
          <Button variant="mint">Browse courses</Button>
        </Link>
      </Card>
    </div>
  )
}
