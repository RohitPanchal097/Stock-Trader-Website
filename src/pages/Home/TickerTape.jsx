import { useEffect, useRef } from "react";

const TradingViewTicker = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Clean up any existing widgets first
    const existingWidget = document.querySelector('.tradingview-widget-container');
    if (existingWidget) {
      existingWidget.remove();
    }

    const container = containerRef.current;
    if (!container) return;

    const widgetConfig = {
      "symbols": [
        { "proName": "FOREXCOM:SPXUSD", "title": "S&P 500 Index" },
        { "proName": "FOREXCOM:NSXUSD", "title": "US 100 Cash CFD" },
        { "proName": "FX_IDC:EURUSD", "title": "EUR to USD" },
        { "proName": "BITSTAMP:BTCUSD", "title": "Bitcoin" },
        { "proName": "BITSTAMP:ETHUSD", "title": "Ethereum" }
      ],
      "showSymbolLogo": true,
      "colorTheme": "dark",
      "isTransparent": false,
      "displayMode": "regular",
      "locale": "en",
      "height": "44",
      "width": "100%"
    };

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify(widgetConfig);

    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'tradingview-widget-container';
    
    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    
    widgetContainer.appendChild(widget);
    widgetContainer.appendChild(script);
    container.appendChild(widgetContainer);

    return () => {
      if (container && container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

export default TickerTape;
