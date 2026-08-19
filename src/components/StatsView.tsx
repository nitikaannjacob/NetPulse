import React, { useState } from 'react';
import { useNetwork } from '../context/NetworkContext';

export const StatsView: React.FC = () => {
  const { 
    bandwidthHistory, 
    testHistory, 
    metrics, 
    setIsTestModalOpen, 
    playBipSound 
  } = useNetwork();

  const [activeMetricTab, setActiveMetricTab] = useState<'bandwidth' | 'history'>('bandwidth');

  // Daily history data
  const weekData = [
    { day: 'MON', dataHeight: 60, timeHeight: 40, dataMb: 480, timeMins: 75 },
    { day: 'TUE', dataHeight: 80, timeHeight: 90, dataMb: 640, timeMins: 140 },
    { day: 'WED', dataHeight: 110, timeHeight: 70, dataMb: 880, timeMins: 110 },
    { day: 'THU', dataHeight: 45, timeHeight: 30, dataMb: 360, timeMins: 50 },
    { day: 'FRI', dataHeight: 95, timeHeight: 100, dataMb: 760, timeMins: 160 },
    { day: 'SAT', dataHeight: 130, timeHeight: 140, dataMb: 1040, timeMins: 220, isPeak: true },
    { day: 'SUN', dataHeight: 50, timeHeight: 20, dataMb: 400, timeMins: 35 },
  ];

  return (
    <div className="space-y-5 pb-8">
      {/* 1. TODAY'S USAGE SECTION */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-[#40484b] dark:text-[#c0c8cb]">
            today
          </span>
          <h2 className="font-body text-[15px] font-bold text-[#1b1c1c] dark:text-[#fcf9f8]">
            TODAY'S USAGE
          </h2>
        </div>

        <div className="bg-[#fcf9f8] dark:bg-[#252626] pixel-border p-3 space-y-3">
          {/* Data Usage Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between font-pixel text-[8px] uppercase text-[#1b1c1c] dark:text-[#fcf9f8]">
              <span>DATA: 600MB</span>
              <span className="text-[#71787c]">LIMIT: 1GB</span>
            </div>
            <div className="pixel-border h-6 w-full p-0.5 bg-[#f0eded] dark:bg-[#1b1c1c]">
              <div 
                className="h-full bg-[#356574] dark:bg-[#baeafc] progress-stepped" 
                style={{ width: '60%' }} 
              />
            </div>
          </div>

          {/* Time Usage Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between font-pixel text-[8px] uppercase text-[#1b1c1c] dark:text-[#fcf9f8]">
              <span>TIME: 1H 20M</span>
              <span className="text-[#71787c]">LIMIT: 3HRS</span>
            </div>
            <div className="pixel-border h-6 w-full p-0.5 bg-[#f0eded] dark:bg-[#1b1c1c]">
              <div 
                className="h-full bg-[#356949] dark:bg-[#b8efc8] progress-stepped" 
                style={{ width: '44%' }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 7-DAY HISTORY SECTION */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-[#40484b] dark:text-[#c0c8cb]">
            bar_chart
          </span>
          <h2 className="font-body text-[15px] font-bold text-[#1b1c1c] dark:text-[#fcf9f8]">
            7-DAY HISTORY
          </h2>
        </div>

        <div className="bg-[#fcf9f8] dark:bg-[#252626] pixel-border p-3">
          {/* Legend */}
          <div className="flex justify-center gap-6 mb-4 font-pixel text-[8px]">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-[#356574] dark:bg-[#baeafc] pixel-border-2" />
              <span className="text-[#1b1c1c] dark:text-[#fcf9f8]">DATA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-[#356949] dark:bg-[#b8efc8] pixel-border-2" />
              <span className="text-[#1b1c1c] dark:text-[#fcf9f8]">TIME</span>
            </div>
          </div>

          {/* Bar Chart Grid */}
          <div className="flex items-end justify-between h-36 border-b-2 border-[#1b1c1c] dark:border-[#71787c] px-1 pt-2">
            {weekData.map((item) => (
              <div key={item.day} className="flex flex-col items-center gap-1 w-full group relative">
                {/* Tooltip on hover */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1b1c1c] text-white font-pixel text-[6px] px-1 py-0.5 whitespace-nowrap z-10 pointer-events-none">
                  {item.dataMb}MB • {item.timeMins}m
                </div>

                <div className="flex items-end gap-[1px]">
                  {/* Data Bar */}
                  <div
                    className={`w-2.5 sm:w-3 pixel-border-2 border-b-0 ${
                      item.isPeak 
                        ? 'bg-[#356574] dark:bg-[#baeafc]' 
                        : 'bg-[#a8d8ea] dark:bg-[#2f5f6f]'
                    }`}
                    style={{ height: `${item.dataHeight * 0.85}px` }}
                  />
                  {/* Time Bar */}
                  <div
                    className={`w-2.5 sm:w-3 pixel-border-2 border-b-0 ${
                      item.isPeak 
                        ? 'bg-[#356949] dark:bg-[#b8efc8]' 
                        : 'bg-[#b5edc5] dark:bg-[#1c5033]'
                    }`}
                    style={{ height: `${item.timeHeight * 0.85}px` }}
                  />
                </div>
                <span className={`font-pixel text-[7px] ${
                  item.isPeak 
                    ? 'text-[#356574] dark:text-[#baeafc] font-bold' 
                    : 'text-[#40484b] dark:text-[#c0c8cb]'
                }`}>
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPOT VS SPOT COMPARISON SECTION */}
      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-[#40484b] dark:text-[#c0c8cb]">
            compare_arrows
          </span>
          <h2 className="font-body text-[15px] font-bold text-[#1b1c1c] dark:text-[#fcf9f8] uppercase">
            SPOT VS SPOT
          </h2>
        </div>

        <div className="bg-[#fcf9f8] dark:bg-[#252626] pixel-border p-3 space-y-4">
          {/* Speed Comparison */}
          <div className="space-y-2">
            <div className="text-center font-pixel text-[7px] text-[#71787c] uppercase">
              AVERAGE SPEED (MBPS)
            </div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[8px] w-8 text-[#1b1c1c] dark:text-[#fcf9f8]">S1</span>
              <div className="pixel-border flex-1 h-4 bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                <div className="h-full bg-[#356574] dark:bg-[#baeafc]" style={{ width: '85%' }} />
              </div>
              <span className="font-pixel text-[8px] w-6 text-right text-[#1b1c1c] dark:text-[#fcf9f8]">42</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[8px] w-8 text-[#1b1c1c] dark:text-[#fcf9f8]">S2</span>
              <div className="pixel-border flex-1 h-4 bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                <div className="h-full bg-[#356949] dark:bg-[#b8efc8]" style={{ width: '45%' }} />
              </div>
              <span className="font-pixel text-[8px] w-6 text-right text-[#1b1c1c] dark:text-[#fcf9f8]">18</span>
            </div>
          </div>

          {/* Congestion Level */}
          <div className="space-y-2">
            <div className="text-center font-pixel text-[7px] text-[#71787c] uppercase">
              CONGESTION LEVEL
            </div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[8px] w-8 text-[#1b1c1c] dark:text-[#fcf9f8]">S1</span>
              <div className="pixel-border flex-1 h-4 bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                <div className="h-full bg-[#ba1a1a]" style={{ width: '90%' }} />
              </div>
              <span className="font-pixel text-[8px] w-6 text-right text-[#ba1a1a] font-bold">HI</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[8px] w-8 text-[#1b1c1c] dark:text-[#fcf9f8]">S2</span>
              <div className="pixel-border flex-1 h-4 bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                <div className="h-full bg-[#356574] dark:bg-[#baeafc]" style={{ width: '25%' }} />
              </div>
              <span className="font-pixel text-[8px] w-6 text-right text-[#356574] dark:text-[#baeafc] font-bold">LO</span>
            </div>
          </div>

          {/* Uptime Streak */}
          <div className="space-y-2">
            <div className="text-center font-pixel text-[7px] text-[#71787c] uppercase">
              UPTIME STREAK
            </div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[8px] w-8 text-[#1b1c1c] dark:text-[#fcf9f8]">S1</span>
              <div className="pixel-border flex-1 h-4 bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                <div className="h-full bg-[#356949] dark:bg-[#b8efc8]" style={{ width: '99%' }} />
              </div>
              <span className="font-pixel text-[8px] w-6 text-right text-[#1b1c1c] dark:text-[#fcf9f8]">99%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-pixel text-[8px] w-8 text-[#1b1c1c] dark:text-[#fcf9f8]">S2</span>
              <div className="pixel-border flex-1 h-4 bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                <div className="h-full bg-[#356949] dark:bg-[#b8efc8]" style={{ width: '75%' }} />
              </div>
              <span className="font-pixel text-[8px] w-6 text-right text-[#1b1c1c] dark:text-[#fcf9f8]">75%</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL-TIME LIVE THROUGHPUT & STATUS HISTORY */}
      <section className="space-y-2">
        {/* Sub tabs */}
        <div className="flex border-b-2 border-[#1b1c1c] dark:border-[#71787c]">
          <button
            onClick={() => {
              playBipSound('click');
              setActiveMetricTab('bandwidth');
            }}
            className={`font-pixel text-[8px] px-3 py-1.5 pixel-border border-b-0 pixel-active ${
              activeMetricTab === 'bandwidth'
                ? 'bg-[#b5edc5] dark:bg-[#1c5033] text-[#1c5033] dark:text-[#b8efc8]'
                : 'bg-[#f0eded] dark:bg-[#303030] text-[#71787c]'
            }`}
          >
            [ LIVE BANDWIDTH ]
          </button>
          <button
            onClick={() => {
              playBipSound('click');
              setActiveMetricTab('history');
            }}
            className={`font-pixel text-[8px] px-3 py-1.5 pixel-border border-b-0 pixel-active ml-1 ${
              activeMetricTab === 'history'
                ? 'bg-[#b5edc5] dark:bg-[#1c5033] text-[#1c5033] dark:text-[#b8efc8]'
                : 'bg-[#f0eded] dark:bg-[#303030] text-[#71787c]'
            }`}
          >
            [ TEST LOGS ({testHistory.length}) ]
          </button>
        </div>

        {activeMetricTab === 'bandwidth' ? (
          <div className="bg-[#fcf9f8] dark:bg-[#252626] pixel-border p-3 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-pixel text-[7px] text-[#71787c]">
                SAMPLING: 4 SEC INTERVAL
              </span>
              <div className="flex items-center gap-3 font-pixel text-[7px]">
                <span className="text-[#356574] dark:text-[#baeafc]">■ DL (Mbps)</span>
                <span className="text-[#356949] dark:text-[#b8efc8]">■ UL (Mbps)</span>
              </div>
            </div>

            {/* Custom Pixel Sparkline / Wave */}
            <div className="h-32 border-2 border-[#1b1c1c] dark:border-[#71787c] bg-[#f0eded] dark:bg-[#1b1c1c] p-2 flex items-end justify-between gap-1 overflow-x-auto">
              {bandwidthHistory.map((point, index) => {
                const dlHeight = Math.min(95, Math.max(10, point.downloadMbps * 1.5));
                const ulHeight = Math.min(95, Math.max(5, point.uploadMbps * 2.2));
                return (
                  <div key={index} className="flex flex-col items-center gap-0.5 flex-1 min-w-[14px]">
                    <div className="flex items-end gap-[1px] w-full justify-center">
                      <div 
                        className="w-1.5 bg-[#356574] dark:bg-[#baeafc]" 
                        style={{ height: `${dlHeight}px` }} 
                        title={`DL: ${point.downloadMbps} Mbps at ${point.time}`}
                      />
                      <div 
                        className="w-1.5 bg-[#356949] dark:bg-[#b8efc8]" 
                        style={{ height: `${ulHeight}px` }} 
                        title={`UL: ${point.uploadMbps} Mbps at ${point.time}`}
                      />
                    </div>
                    <span className="font-pixel text-[5px] text-[#71787c] truncate w-full text-center">
                      {point.time.slice(-4)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center text-[#71787c] font-pixel text-[7px] pt-1">
              <span>CURRENT DL: {metrics.downloadSpeedMbps} Mbps</span>
              <span>CURRENT UL: {metrics.uploadSpeedMbps} Mbps</span>
            </div>
          </div>
        ) : (
          <div className="bg-[#fcf9f8] dark:bg-[#252626] pixel-border p-2 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#1b1c1c] dark:border-[#71787c] font-pixel text-[7px] text-[#71787c]">
                  <th className="p-1">TIME</th>
                  <th className="p-1">STATUS</th>
                  <th className="p-1">DL (Mbps)</th>
                  <th className="p-1">PING</th>
                  <th className="p-1">LOSS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2e1] dark:divide-[#40484b] font-pixel text-[7px]">
                {testHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-[#f0eded] dark:hover:bg-[#303030]">
                    <td className="p-1.5 text-[#1b1c1c] dark:text-[#fcf9f8]">{item.timestamp}</td>
                    <td className="p-1.5">
                      <span className={`px-1 py-0.5 border ${
                        item.status === 'online'
                          ? 'bg-[#b8efc8] text-[#1c5033] border-[#1c5033]'
                          : 'bg-[#ffdad6] text-[#ba1a1a] border-[#ba1a1a]'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-1.5 text-[#356574] dark:text-[#baeafc]">{item.downloadSpeedMbps}</td>
                    <td className="p-1.5">{item.pingMs}ms</td>
                    <td className="p-1.5">{item.packetLossPct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Floating Network Diagnostic Trigger (FAB) */}
      <button
        onClick={() => {
          playBipSound('click');
          setIsTestModalOpen(true);
        }}
        className="fixed right-4 bottom-20 z-40 bg-[#356574] text-white p-3 pixel-border pixel-shadow pixel-active flex items-center justify-center gap-2 hover:bg-[#2f5f6f]"
        aria-label="Run Network Test"
      >
        <span className="material-symbols-outlined text-[20px]">analytics</span>
        <span className="font-pixel text-[7px] hidden sm:inline">[ RUN TEST ]</span>
      </button>
    </div>
  );
};
