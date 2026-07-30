import { FaSpinner, FaBoxOpen } from "react-icons/fa";

const Loading = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center">

        {/* Animated Icon */}
        <div className="relative flex justify-center mb-6">
          

          <FaSpinner className="text-5xl text-primary animate-spin" />
        </div>

        {/* Title */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <FaBoxOpen className="text-2xl text-primary animate-bounce" />
          <h2 className="text-3xl font-bold">
            Loading Product...
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-base-content/70 mb-6">
          Please wait while we prepare your product.
        </p>

        {/* Progress */}
        <progress className="progress progress-primary w-72"></progress>

      </div>
    </div>
  );
};

export default Loading;