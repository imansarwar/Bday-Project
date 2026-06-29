import { SynapseXLogo } from './SynapseXLogo';

const FOOTER_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_080203_fd7f4f85-3a86-4837-8192-85e7bfe68e75.mp4';

export function Footer() {
  return (
    <footer className="bg-black overflow-hidden">
      <div className="flex flex-col md:flex-row min-h-[400px]">
        {/* Left: video */}
        <div className="relative h-[300px] md:h-auto md:w-1/2 overflow-hidden flex-shrink-0">
          <video
            src={FOOTER_VIDEO}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        {/* Right: content */}
        <div className="flex flex-col justify-between p-10 sm:p-16 flex-1">
          {/* Top */}
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <SynapseXLogo size={18} className="text-white/70" />
              <span
                className="text-white/70 font-medium tracking-tight"
                style={{ fontSize: 15 }}
              >
                SynapseX
              </span>
            </div>
            <p
              className="text-white/40 leading-relaxed max-w-sm"
              style={{ fontSize: 'clamp(14px, 1.5vw, 15px)' }}
            >
            The next chapter starts today. Wishing you every beautiful thing
            you deserve — which is everything, obviously.
            </p>
          </div>

          {/* Bottom */}
          <p className="text-white/25 mt-12" style={{ fontSize: 12 }}>
            &copy; Made with love. Happy Birthday — today is entirely yours. 🎂
          </p>
        </div>
      </div>
    </footer>
  );
}
