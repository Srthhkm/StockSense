'use client';

import React, { memo, useEffect, useRef } from 'react';
import useTradingViewWidget from "@/hooks/useTradingViewWidget";
import { cn } from "@/lib/utils";

interface TradingViewWidgetProps {
  title?: string;
  scriptUrl: string;
  config: Record<string, any>;
  height?: number;
  className?: string;
}

const TradingViewWidget = ({
  title,
  scriptUrl,
  config,
  height = 600,
  className
}: TradingViewWidgetProps) => {
  
  const containerRef = useTradingViewWidget(scriptUrl, config, height);

  // ⭐ Custom Heatmap Click Interceptor (works 100%)
  const widgetWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only apply to Heatmap widget (your config includes dataSource)
    if (!config?.dataSource) return;

    const wrapper = widgetWrapperRef.current;
    if (!wrapper) return;

    const handleHeatmapClick = () => {
      // Heatmap tooltip holds the symbol like "NASDAQ:AAPL"
      const tooltipEl = document.querySelector(".tv-heatmap__tooltip-symbol");

      if (tooltipEl) {
        const raw = tooltipEl.textContent || "";
        const symbol = raw.replace(/^.*:/, "").trim(); // Extract "AAPL"

        if (symbol) {
          window.location.href = `/stocks/${symbol}`;
        }
      }
    };

    wrapper.addEventListener("click", handleHeatmapClick);

    return () => wrapper.removeEventListener("click", handleHeatmapClick);
  }, [config]);


  return (
    <div className="w-full">
      {title && (
        <h3 className="font-semibold text-2xl text-gray-100 mb-5">{title}</h3>
      )}

      {/* Wrapper with ref to catch clicks */}
      <div
        ref={widgetWrapperRef}
        className={cn("relative", className)}
        style={{ cursor: config?.dataSource ? "pointer" : "default" }} // pointer only on heatmap
      >
        <div
          className="tradingview-widget-container"
          ref={containerRef}
        >
          <div
            className="tradingview-widget-container__widget"
            style={{ height, width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
};

export default memo(TradingViewWidget);
