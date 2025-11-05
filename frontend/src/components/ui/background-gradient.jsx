import { cn } from "../../lib/utils.js"; 
import React from "react";

export const BackgroundGradient = ({
  children,
  className,
  containerClassName,
  animate = true,
}) => {
  return (
    <div className={cn("relative rounded-3xl p-1", containerClassName)}>
      
      <div
        className={cn(
          "absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-400 via-purple-600 to-yellow-400",
          "bg-[length:400%_400%] filter blur-lg opacity-75",
          animate ? "animate-gradient" : ""
        )}
        style={{
          animationDuration: animate ? "8s" : "0s",
        }}
      />

      <div
        className={cn(
          "relative rounded-3xl bg-gray-900/90 border border-gray-700/50 p-8",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
};
