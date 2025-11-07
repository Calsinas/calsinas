import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] grid grid-cols-1 md:grid-cols-5 overflow-hidden">
      {/* Left side - Hero Image */}
      <div className="relative col-span-2 h-screen">
        <Image 
          alt="hero-img" 
          src={'https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg'} 
          className="w-full h-full object-cover"
          fill
          priority
        />
      </div>

      {/* Right side - Content */}
      <div className="col-span-3 bg-[#1a1a1a] h-screen flex flex-col justify-between p-12 md:p-16 relative">
        {/* Top right label */}
        <div className="absolute top-8 right-8 md:top-12 md:right-16">
          <p className="text-white text-sm md:text-base tracking-widest font-light">PRESENTATION</p>
        </div>

        {/* Main title - centered */}
        <div className="flex-1 flex items-center justify-start">
          <div>
            <h1 className="text-white text-[8rem] md:text-[12rem] lg:text-[15rem] xl:text-[18rem] leading-none font-black tracking-tighter">
              CALSINAS
            </h1>
            <h1 className="text-white text-[8rem] md:text-[12rem] lg:text-[15rem] xl:text-[18rem] leading-none font-black tracking-tighter -mt-4 md:-mt-8">
              MAIN
            </h1>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex items-end justify-between">
          {/* Bottom left - Company info */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            <div>
              <p className="text-white text-lg md:text-xl font-bold tracking-tight">CALSINAS</p>
              <p className="text-white text-lg md:text-xl font-bold tracking-tight">SYSTEM CO</p>
            </div>
          </div>

          {/* Bottom right - Year in circle */}
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gray-400/30 backdrop-blur-sm flex items-center justify-center">
            <span className="text-[#1a1a1a] text-5xl md:text-6xl font-black">2025</span>
          </div>
        </div>

        {/* Website URL - bottom center */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 hidden md:block">
          <p className="text-white text-xs tracking-widest font-light">WWW.CALSINAS.COM</p>
        </div>

        {/* Arrow icon - bottom right corner */}
        <div className="absolute bottom-8 right-8 md:bottom-12 md:right-16">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
