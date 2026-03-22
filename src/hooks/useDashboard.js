import { useState, useMemo, useCallback } from 'react';
import { generateScrapedData } from '../data/mockDataGenerator';

/**
 * Custom hook that manages all dashboard state and derived metrics.
 */
export function useDashboard() {
  const [step, setStep] = useState('setup');
  const [shopName, setShopName] = useState('');
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [customDescription, setCustomDescription] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [lastScan, setLastScan] = useState(null);
  const [scrapedData, setScrapedData] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  const runScan = useCallback(() => {
    setIsScanning(true);
    setTimeout(() => {
      const newData = generateScrapedData(selectedDomain);
      setScrapedData(newData);
      setLastScan(new Date().toLocaleTimeString());
      setIsScanning(false);
    }, 2000);
  }, [selectedDomain]);

  const handleStartSetup = useCallback(() => {
    if (shopName && selectedDomain) {
      setStep('dashboard');
      // Trigger initial scan after entering dashboard
      setIsScanning(true);
      setTimeout(() => {
        const newData = generateScrapedData(selectedDomain);
        setScrapedData(newData);
        setLastScan(new Date().toLocaleTimeString());
        setIsScanning(false);
      }, 2000);
    }
  }, [shopName, selectedDomain]);

  // Derived metrics
  const emergingProducts = useMemo(() => scrapedData.filter((d) => d.isNew), [scrapedData]);

  const priceDrops = useMemo(() => {
    // Group by product name, find the competitor with the lowest price
    const grouped = {};
    scrapedData.forEach((d) => {
      if (!grouped[d.name]) grouped[d.name] = [];
      grouped[d.name].push(d);
    });

    return Object.values(grouped)
      .map((items) => {
        const sorted = [...items].sort((a, b) => a.price - b.price);
        const cheapest = sorted[0];
        const avgPrice = items.reduce((s, i) => s + i.price, 0) / items.length;
        const dropPct = ((avgPrice - cheapest.price) / avgPrice) * 100;
        if (dropPct < 2) return null; // Only show meaningful drops
        return {
          ...cheapest,
          oldPrice: Math.round(avgPrice),
          dropPercent: Math.round(dropPct),
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.dropPercent - a.dropPercent);
  }, [scrapedData]);

  const marketShare = useMemo(() => {
    const counts = {};
    scrapedData.forEach((d) => (counts[d.competitor] = (counts[d.competitor] || 0) + 1));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [scrapedData]);

  const alerts = useMemo(() => {
    const alertsList = [];
    
    // 1. Stock Up Alert: High Volatility + Low "Simulated" Inventory
    // We'll use a deterministic hash of the product name to simulate inventory
    const getSimulatedStock = (name) => {
      let hash = 0;
      for (let i = 0; i < name.length; i++) hash = (hash << 5) - hash + name.charCodeAt(i);
      return Math.abs(hash % 50); // 0-49 units
    };

    const uniqueProducts = Array.from(new Set(scrapedData.map(d => d.name)));
    
    uniqueProducts.forEach(name => {
      const productEntries = scrapedData.filter(d => d.name === name);
      const avgVol = productEntries.reduce((s, i) => s + parseFloat(i.volatility), 0) / productEntries.length;
      const stock = getSimulatedStock(name);

      // Rule A: High Priority Restock (Urgent)
      if (avgVol > 7 && stock < 12) {
        alertsList.push({
          id: `stock-${name}`,
          type: 'urgent',
          title: 'Critical Stock Alert',
          message: `Demand for ${name} is surging, but your stock is low (${stock} units).`,
          icon: 'package',
          details: {
            rationale: `Market activity for "${name}" has spiked by ${avgVol.toFixed(1)}% across Amazon and Reliance Digital. This usually indicates a short-term supply bottleneck or a viral trend.`,
            recommendation: `Restock at least 40 units immediately. Our analysis suggest a 92% sell-through rate within 7 days at current price levels.`,
            marketSignal: `Competitors (Croma, Vijay Sales) are currently out of stock or have increased prices by 3%.`
          }
        });
      }

      // Rule B: Lifecycle Shift (Warning) - Concept of selling old for new
      const isOldVersion = name.includes('14') || name.includes('15') || name.includes('16');
      if (isOldVersion && avgVol < 4 && stock > 30) {
        alertsList.push({
          id: `lifecycle-${name}`,
          type: 'warning',
          title: 'Lifecycle Shift Detected',
          message: `${name} demand is fading as newer models (iPhone 17/18) gain traction.`,
          icon: 'percent',
          details: {
            rationale: `With the upcoming launch of next-gen hardware (iPhone 18 concept), demand for previous cycles like ${name} has dropped by 45%. Holding this stock carries high depreciation risk.`,
            recommendation: `Implement a 12-15% "Upgrade Event" discount. This "Safe Discount" keeps your margin above 8% while clearing shelf space for higher-turnover new releases.`,
            marketSignal: `Flipkart and Amazon have already started aggressive "End of Season" pricing on this specific model.`
          }
        });
      }
    });

    // Rule C: Amazon/Flipkart Launch Watch
    const marketSurges = scrapedData.filter(d => 
      (d.competitor === 'Amazon.in' || d.competitor === 'Flipkart') && 
      d.isNew && 
      parseFloat(d.volatility) > 8
    );

    marketSurges.forEach(surge => {
      alertsList.push({
        id: `surge-${surge.id}`,
        type: 'info',
        title: 'Platform Demand Surge',
        message: `${surge.name} is trending rapidly on ${surge.competitor}.`,
        icon: 'trending',
        details: {
          rationale: `We detected a 24-hour demand spike for "${surge.name}" on ${surge.competitor}. This product is currently outperforming 90% of its category peers in search volume.`,
          recommendation: `Evaluate for immediate listing if you have supplier access. This is a "High Velocity" opportunity with low initial competition.`,
          marketSignal: `Verified purchase reviews are growing at 5x the category average on Amazon.in.`
        }
      });
    });

    return alertsList.sort((a, b) => (a.type === 'urgent' ? -1 : 1));
  }, [scrapedData]);

  return {
    step,
    shopName,
    setShopName,
    selectedDomain,
    setSelectedDomain,
    customDescription,
    setCustomDescription,
    isScanning,
    lastScan,
    scrapedData,
    activeTab,
    setActiveTab,
    runScan,
    handleStartSetup,
    emergingProducts,
    priceDrops,
    marketShare,
    alerts,
  };
}
