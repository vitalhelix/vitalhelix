import Image from "next/image";

/* Hero: typewriter on headline (2.5s, teal cursor); even line-split on subcopy (see globals.css) */

const sections = {
  hero: "home",
  problem: "problem",
  solution: "solution",
  cta: "share",
};

export default function Page() {
  return (
    <main className="flex flex-col">
      {/* HERO - navy bg, big top logo (vitalhelix-dark), centered text, OPTION A: headline type-in */}
      <section
        id={sections.hero}
        className="bg-vh-navy text-white px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-3xl w-full flex flex-col items-center text-center">
          {/* Top logo: vitalhelix-dark.png, big (h-20/h-24), full width */}
          <div className="w-full flex justify-center">
            <Image
              src="/vitalhelix-dark.png"
              alt="VitalHelix"
              width={320}
              height={96}
              className="h-20 w-auto sm:h-24"
              priority
            />
          </div>
          {/* DESKTOP (md+): typewriter, single line + teal cursor | MOBILE: static, two-line break */}
          <h1 className="mt-12 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-center">
            <span className="hidden md:block">
              <span className="hero-typewriter-outer">
                <span className="hero-typewriter-wrap">
                  Predictive intelligence for IVF outcomes
                </span>
              </span>
            </span>
            <span className="block md:hidden">
              <span className="block">Predictive intelligence</span>
              <span className="block">for IVF outcomes</span>
            </span>
          </h1>
          {/* Even line split — same copy, similar character length per line */}
          <p className="mt-6 text-base sm:text-lg text-vh-muted max-w-xl text-center mx-auto flex flex-col">
            <span className="block">IVF costs women $100k+ per live birth with no way</span>
            <span className="block">to predict success. <span className="text-white">VitalHelix</span> changes that.</span>
          </p>
          <p className="mt-6 text-sm text-vh-muted max-w-xl text-center mx-auto flex flex-col">
            <span className="block">Designed with clinicians and data scientists to bring</span>
            <span className="block">transparent, science-backed decision support to fertility care.</span>
          </p>
          <a
            href={`#${sections.cta}`}
            className="mt-8 inline-flex justify-center rounded-md bg-vh-teal px-6 py-3 text-base font-semibold text-white"
          >
            Join waitlist
          </a>
        </div>
      </section>

      {/* PROBLEM - logo right on desktop, below text on mobile/tablet */}
      <section
        id="faq"
        className="bg-white text-vh-navy px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl flex flex-col md:flex-row md:items-center md:gap-12">
          <div className="flex-1 flex flex-col">
            <h2 className="text-2xl sm:text-3xl font-semibold text-vh-violet">
              Billions spent, outcomes unknown.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed">
              IVF is a $30B market where:
            </p>
            <ul className="mt-3 space-y-1 text-sm sm:text-base leading-relaxed">
              <li>• Cycles cost $20-30k each</li>
              <li>• Women 40+ often need 3-5 cycles</li>
              <li>• Clinics optimize per cycle, not lifetime outcome</li>
            </ul>
            <p className="mt-4 text-sm sm:text-base font-medium">
              No predictive infrastructure exists for women&apos;s health.
            </p>
          </div>
          <div className="flex-shrink-0 flex justify-center md:justify-end md:w-auto w-full mt-8 md:mt-0">
            <Image
              src="/logo-icon.png"
              alt=""
              width={192}
              height={192}
              className="h-48 w-auto object-contain"
              aria-hidden
            />
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="bg-vh-navy text-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl flex flex-col">
          <h2 className="text-2xl sm:text-3xl font-semibold">
            VitalHelix: The FICO score for women&apos;s biology.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-vh-muted">
            We predict IVF outcomes before treatment starts.
          </p>
          <ul className="mt-4 space-y-1 text-sm sm:text-base text-vh-muted">
            <li>• Built with fertility specialists</li>
            <li>• Science-backed decision intelligence</li>
            <li>• Fewer failed cycles, lower cost per live birth</li>
          </ul>
        </div>
      </section>

      {/* FINAL CTA - button single line; disclaimer single line when room, wraps on narrow */}
      <section
        id={sections.cta}
        className="bg-white text-vh-navy px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl flex flex-col">
          <h2 className="text-2xl sm:text-3xl font-semibold text-vh-violet">
            Help women succeed faster.
          </h2>
          <p className="mt-3 text-sm sm:text-base">
            Join waitlist to access predictions first.
          </p>
          <form
            method="POST"
            data-netlify="true"
            name="waitlist-footer"
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="hidden"
              name="form-name"
              value="waitlist-footer"
            />
            <label className="sr-only" htmlFor="email-footer">
              Email address
            </label>
            <input
              id="email-footer"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-md border border-vh-border px-3 py-2 text-sm placeholder:text-vh-muted focus:outline-none focus:ring-2 focus:ring-vh-teal"
            />
            <button
              type="submit"
              className="inline-flex justify-center items-center rounded-md bg-vh-teal px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap min-w-[8rem] sm:min-w-[10rem]"
            >
              Join waitlist
            </button>
          </form>
          <p className="mt-4 text-xs text-vh-muted max-w-md md:whitespace-nowrap md:max-w-none">
            We&apos;ll share early access to our predictive models and invite
            you to shape how decision intelligence supports real IVF journeys.
          </p>
        </div>
      </section>
    </main>
  );
}
