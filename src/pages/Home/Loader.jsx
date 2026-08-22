import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-base-100">
      <div className="text-center">

        {/* Loader */}
        <div className="relative mx-auto mb-6 h-20 w-20">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary border-r-secondary"></div>

          <div className="absolute inset-3 flex items-center justify-center rounded-full bg-base-100">
            <span className="text-2xl font-bold text-primary">
              &lt;/&gt;
            </span>
          </div>
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold">
          Indrojit Mondal
        </h2>

        <p className="mt-2 text-sm opacity-60">
          Loading portfolio...
        </p>

        {/* Animated dots */}
        <div className="mt-4 flex justify-center gap-1">
          <span className="h-2 w-2 animate-bounce rounded-full bg-primary"></span>

          <span
            className="h-2 w-2 animate-bounce rounded-full bg-primary"
            style={{ animationDelay: "150ms" }}
          ></span>

          <span
            className="h-2 w-2 animate-bounce rounded-full bg-primary"
            style={{ animationDelay: "300ms" }}
          ></span>
        </div>

      </div>
    </div>
  );
};

export default Loader;