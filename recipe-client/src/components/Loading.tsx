import Lottie from "lottie-react";

import cookingAnimation from "../assets/animations/cooking.json";

const Loading = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50/30 font-sans relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-orange-200/20 rounded-full blur-[100px] -z-10"></div>

      <div className="flex flex-col items-center justify-center scale-100 animate-in fade-in duration-500 p-4 mb-6">
        <div className="w-75 h-75 md:w-75 md:h-75 drop-shadow-xl">
          <Lottie
            animationData={cookingAnimation}
            loop={true}
            autoplay={true}
          />
        </div>

        <div className="mt-6 z-10 text-center max-w-md w-full mx-4">
          <div className="min-h-[3rem] flex items-center justify-center">
            <h2 className="text-xl md:text-2xl font-black text-gray-800 tracking-tight leading-tight drop-shadow-sm">
              Wait sa, nag-TikTok pa ang chef...
            </h2>
          </div>

          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></span>
            <p className="text-orange-600 font-bold uppercase tracking-widest text-[10px] md:text-xs ml-2">
              Huwat lang, lami lagi ni!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
