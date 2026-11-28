import Button from "../common/Button.jsx";
// hero.webp is a compressed export of hero.png (2.1 MB -> 166 KB). When the
// hero photo changes, export the new image to hero.webp as well.
import heroImage from "../../assets/images/hero.webp";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffdf7] to-white">
      {/* Background Glow */}
      <div className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-24 top-16 h-[560px] w-[560px] rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />

      {/* On desktop the hero fills the first screen below the 88px navbar. */}
      <div className="relative mx-auto grid w-[min(1120px,calc(100%-2rem))] items-center gap-12 py-16 sm:py-20 lg:min-h-[calc(100vh-88px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        {/* LEFT: copy echoes the banner in the photo */}
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm">
            {/* <span className="h-px w-8 shrink-0 bg-primary" aria-hidden="true" />Your Tech World Starts Here */}
          </p>

          <h1 className="mt-0 text-dark">
            <span className="block text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]">
              Digital Solutions for a{" "}
              <span className="text-primary sm:whitespace-nowrap lg:whitespace-normal">
                Smarter Tomorrow
              </span>
            </span>
            <span className="sr-only">, </span>
            <span className="mt-5 block text-balance text-lg font-semibold leading-snug text-dark/75 sm:text-xl">
              A Software Development &amp; IT&nbsp;Hub Company
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            From software and web development to IT consultancy,
            cybersecurity and digital skills training, Payiani Technologies
            helps businesses, schools, hospitals, NGOs and SACCOs across Kenya
            work smarter with secure, scalable technology.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button as="a" href="/contact" className="px-7">
              Request a Quote
            </Button>

            <Button
              as="a"
              href="/services"
              className="border border-primary bg-white px-7 text-primary hover:bg-primary hover:text-white"
            >
              Explore Services
            </Button>
          </div>
        </div>

        {/* RIGHT: on wide screens the photo extends up to 96px past the page
            grid, always keeping at least 32px from the edge of the screen */}
        <div className="relative lg:-mr-[clamp(0px,calc((100vw-min(1120px,100vw-2rem))/2-32px),96px)]">
          {/* Gold frame offset into the column gap, picking up the banner's gold */}
          <div
            className="absolute -bottom-5 -left-5 right-8 top-8 hidden rounded-[1.75rem] border-2 border-primary/40 lg:block"
            aria-hidden="true"
          />
          <img
            src={heroImage}
            alt="Smiling professional celebrating while checking a phone at a laptop, next to a Payiani Technologies banner reading “Digital Solutions for a Smarter Tomorrow” and listing software development, web development, IT consultancy, cybersecurity and digital skills training"
            width={1672}
            height={941}
            fetchPriority="high"
            className="relative w-full rounded-[1.5rem] shadow-[0_35px_80px_rgba(0,0,0,.15)] ring-1 ring-dark/5"
          />
        </div>
      </div>
    </section>
  );
}
