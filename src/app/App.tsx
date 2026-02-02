import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export default function App() {
  return (
    <div className="size-full bg-black text-white overflow-auto">
      {/* Hero Section - Main */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1711662171213-4141abec218f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwc2NpLWZpJTIwc2hvb3RlcnxlbnwxfHx8fDE3NzAwMTQzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="The First Descendant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-6xl md:text-8xl lg:text-9xl tracking-wider mb-4">
            THE{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_30px_rgba(96,165,250,0.8)] my-4">
              FIRST DESCENDANT
            </span>
          </h1>
          <button className="mt-8 px-12 py-4 text-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 uppercase tracking-widest shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:shadow-[0_0_50px_rgba(6,182,212,0.8)] transform hover:scale-105">
            Play Now
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Game Introduction Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl text-center mb-20 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Story
          </h2>

          {/* Phase 1 */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
            <div className="order-2 md:order-1">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl text-cyan-400">01</span>
                <div className="h-1 flex-1 bg-gradient-to-r from-cyan-400 to-transparent"></div>
              </div>
              <h3 className="text-3xl md:text-4xl mb-6 text-cyan-300">
                A destiny born from destruction
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                The once prosperous and beautiful planet, Ingris.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative overflow-hidden rounded-lg shadow-[0_0_50px_rgba(6,182,212,0.3)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1769255119710-cc682f1d882c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGllbiUyMHBsYW5ldCUyMGRlc3RydWN0aW9ufGVufDF8fHx8MTc3MDAxNDIwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Planet Ingris"
                  className="w-full h-80 object-cover transform hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Phase 2 */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
            <div>
              <div className="relative overflow-hidden rounded-lg shadow-[0_0_50px_rgba(6,182,212,0.3)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1710858219135-32fab1809bef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwY29tYmF0JTIwYmF0dGxlfGVufDF8fHx8MTc3MDAxNDIwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Burgas Battle"
                  className="w-full h-80 object-cover transform hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl text-cyan-400">02</span>
                <div className="h-1 flex-1 bg-gradient-to-r from-cyan-400 to-transparent"></div>
              </div>
              <h3 className="text-3xl md:text-4xl mb-6 text-cyan-300">
                Let's take down the Burgas that appeared on Ingris.
              </h3>
            </div>
          </div>

          {/* Phase 3 */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-6xl text-cyan-400">03</span>
                <div className="h-1 flex-1 bg-gradient-to-r from-cyan-400 to-transparent"></div>
              </div>
              <h3 className="text-3xl md:text-4xl mb-6 text-cyan-300">
                Hope still remains for the shattered humanity.
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                Let's eliminate the Burgas scientific faction.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative overflow-hidden rounded-lg shadow-[0_0_50px_rgba(6,182,212,0.3)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1703192163734-12eeb6aebcfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBob3BlJTIwZnV0dXJlfGVufDF8fHx8MTc3MDAxNDIwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Hope for Humanity"
                  className="w-full h-80 object-cover transform hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
            Important Notice
          </h2>

          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8 space-y-6 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-yellow-400 flex-shrink-0"></div>
              <p className="text-gray-300 leading-relaxed">
                Listing items for sale is possible regardless of whether you are logged into the game.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-yellow-400 flex-shrink-0"></div>
              <p className="text-gray-300 leading-relaxed">
                The seller's online status is not updated in real-time and may be delayed by approximately 10 minutes.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-yellow-400 flex-shrink-0"></div>
              <p className="text-gray-300 leading-relaxed">
                The "Buy" action can only be performed once every 30 seconds. Repeated attempts may cause inconvenience to the seller.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-500 border-t border-gray-800">
        <p className="text-sm">© 2026 THE FIRST DESCENDANT. All rights reserved.</p>
      </footer>
    </div>
  );
}