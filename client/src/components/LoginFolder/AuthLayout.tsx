const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-50/40 flex items-center justify-center p-4 sm:p-6">
      {/* Smaller card overall */}
      <div className="w-full max-w-4xl shadow-2xl rounded-2xl overflow-hidden bg-white h-[500px]">
        <div className="flex flex-col md:flex-row h-full">
          {/* Left - branding section (now more compact) */}
          <div className="md:w-1/2 bg-[#655BDF] text-white flex flex-col justify-center items-center px-2 py-4 sm:px-6 sm:py-8 md:p-8 lg:p-8">
            <h1 className="text-2xl sm:text-4xl md:text-4xl font-semibold mb-6 tracking-tight">
              ExTrack
            </h1>

            <div className="bg-white/25 backdrop-blur-sm p-6 sm:p-8 rounded-3xl mb-6 shadow-inner">
              {/* <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-md" /> */}
              <img
                src="/extract_logo.jfif"
                alt="ExTrack Logo"
                className="w-20 h-20 sm:w-32 sm:h-32 rounded-full shadow-md"
              />
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold mb-3 text-center">
              Create Your Account
            </h2>

            <p className="text-center max-w-xs opacity-90 text-sm sm:text-base leading-relaxed px-2">
              Signup to create, discover and connect with the global community
            </p>
          </div>

          {/* Right - form area (more compact padding) */}
          <div className="md:w-1/2 flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 md:p-10 lg:p-12 bg-white">
            <div className="w-full max-w-md space-y-6 sm:space-y-8">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;