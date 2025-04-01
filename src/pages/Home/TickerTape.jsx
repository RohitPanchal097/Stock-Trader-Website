import { useEffect, useRef } from "react";

const TickerTape = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Ensure there's a container to append the widget
    const container = containerRef.current;
    if (!container) return;

    // Clean up the previous widget if it exists
    container.innerHTML = ''; // Clear any previous widget inside the container

    // Configuration for the widget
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

    // Create a script element for the widget
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.type = 'text/javascript';
    script.async = true;
    script.textContent = JSON.stringify(widgetConfig);

    // Create a container for the widget
    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'tradingview-widget-container';

    // Create the widget itself
    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';

    // Append the widget and script to the container
    widgetContainer.appendChild(widget);
    widgetContainer.appendChild(script);

    // Append the widget container to the referenced container
    container.appendChild(widgetContainer);

    // Cleanup the widget on unmount
    return () => {
      container.innerHTML = ''; // Clear the widget container when the component is removed
    };
  }, []); // Empty array means the effect runs only once, on mount

  return (
    <div ref={containerRef} className="tradingview-widget-container"></div>
  );
};

export default TickerTape;
