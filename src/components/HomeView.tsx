import React from 'react';
import { useNetwork } from '../context/NetworkContext';

export const HomeView: React.FC = () => {
  const { 
    hotspots, 
    metrics, 
    isRefreshing, 
    refreshHotspots, 
    connectToHotspot, 
    setCurrentTab, 
    setSelectedLabId,
    setIsTestModalOpen,
    playBipSound
  } = useNetwork();

  const publicHotspots = hotspots.filter(h => h.category === 'public');
  const labHotspots = hotspots.filter(h => h.category === 'lab');

  const handleLabClick = (labId: string) => {
    playBipSound('click');
    setSelectedLabId(labId);
    setCurrentTab('otp');
  };

  const handleBestNetworkClick = () => {
    // Find best network (highest speed or unlocked lab, otherwise StudySpot 1)
    const best = hotspots.find(h => h.status === 'unlocked') || hotspots.find(h => h.status === 'good') || hotspots[0];
    if (best) {
      connectToHotspot(best.id);
    }
  };

  return (
    <div className="space-y-4 pb-4">
      {/* 1. Recommendation Banner */}
      <section>
        <button
          onClick={handleBestNetworkClick}
          className="w-full bg-[#b5edc5] dark:bg-[#1c5033] text-[#1c5033] dark:text-[#b8efc8] p-3 pixel-border flex items-center justify-center pixel-active transition-transform"
        >
          <span className="font-pixel text-[8px] md:text-[9px] text-center leading-tight tracking-wider animate-pulse">
            &gt;&gt; [BEST NETWORK]: CONNECT NOW &lt;&lt;
          </span>
        </button>
      </section>

      {/* 2. Real-Time Telemetry Quick Strip */}
      <section className="bg-[#fcf9f8] dark:bg-[#252626] pixel-border p-3 space-y-2">
        <div className="flex justify-between items-center border-b-2 border-[#e4e2e1] dark:border-[#40484b] pb-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#356949] inline-block animate-ping" />
            <span className="font-pixel text-[8px] text-[#40484b] dark:text-[#c0c8cb]">
              SYSTEM: {metrics.status.toUpperCase()}
            </span>
          </div>
          <span className="font-pixel text-[7px] text-[#71787c]">
            UPDATED: {metrics.lastUpdated}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center pt-1">
          <div className="p-1.5 bg-[#f0eded] dark:bg-[#303030] pixel-border-2">
            <span className="font-pixel text-[6px] text-[#71787c] block uppercase">PING</span>
            <span className="font-pixel text-[10px] text-[#356574] dark:text-[#baeafc] font-bold">
              {metrics.status === 'offline' ? '--' : `${metrics.pingMs}ms`}
            </span>
          </div>
          <div className="p-1.5 bg-[#f0eded] dark:bg-[#303030] pixel-border-2">
            <span className="font-pixel text-[6px] text-[#71787c] block uppercase">DOWNLOAD</span>
            <span className="font-pixel text-[10px] text-[#356949] dark:text-[#b8efc8] font-bold">
              {metrics.status === 'offline' ? '0.0' : `${metrics.downloadSpeedMbps}`}
            </span>
          </div>
          <div className="p-1.5 bg-[#f0eded] dark:bg-[#303030] pixel-border-2">
            <span className="font-pixel text-[6px] text-[#71787c] block uppercase">LOSS</span>
            <span className="font-pixel text-[10px] text-[#76574d] dark:text-[#ffdbcf] font-bold">
              {metrics.packetLossPct}%
            </span>
          </div>
        </div>

        <div className="pt-1 flex items-center justify-between">
          <span className="font-pixel text-[7px] text-[#71787c] truncate max-w-[200px]">
            GATEWAY: {metrics.gatewayIp}
          </span>
          <button
            onClick={() => {
              playBipSound('click');
              setIsTestModalOpen(true);
            }}
            className="font-pixel text-[7px] px-2 py-1 bg-[#a8d8ea] dark:bg-[#2f5f6f] text-[#2f5f6f] dark:text-[#a8d8ea] pixel-border-2 pixel-active"
          >
            [ RUN SPEED TEST ]
          </button>
        </div>
      </section>

      {/* 3. PUBLIC WIFI SECTION */}
      <section className="space-y-2">
        <h2 className="font-body text-[15px] font-bold text-[#1b1c1c] dark:text-[#fcf9f8] flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">public</span>
          PUBLIC WIFI
        </h2>

        <div className="space-y-3">
          {publicHotspots.map((spot) => {
            const isGood = spot.status === 'good';
            const isConnected = spot.connected;

            return (
              <article
                key={spot.id}
                onClick={() => connectToHotspot(spot.id)}
                className={`p-3 pixel-border flex flex-col gap-2 transition-transform cursor-pointer pixel-active relative overflow-hidden ${
                  isConnected 
                    ? 'bg-[#ffffff] dark:bg-[#303030] ring-2 ring-[#356949]' 
                    : 'bg-[#fcf9f8] dark:bg-[#252626]'
                }`}
              >
                {/* Header of Card */}
                <div className="flex justify-between items-start">
                  <div className="flex gap-2 items-center">
                    <span 
                      className="material-symbols-outlined text-[#356574] dark:text-[#baeafc] text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      wifi
                    </span>
                    <h3 className="font-body text-[15px] font-bold text-[#1b1c1c] dark:text-[#fcf9f8]">
                      {spot.name}
                    </h3>
                    {isConnected && (
                      <span className="font-pixel text-[6px] px-1 bg-[#356949] text-white">
                        [ACTIVE]
                      </span>
                    )}
                  </div>

                  <span className={`font-pixel text-[8px] px-2 py-0.5 border-[2px] border-[#1b1c1c] dark:border-[#71787c] ${
                    isGood 
                      ? 'bg-[#b8efc8] text-[#1c5033] dark:bg-[#1c5033] dark:text-[#b8efc8]'
                      : 'bg-[#f0c8ba] text-[#705248] dark:bg-[#5c4036] dark:text-[#f0c8ba]'
                  }`}>
                    {isGood ? '[GOOD]' : '[BUSY]'}
                  </span>
                </div>

                {/* Signal bars & stats row */}
                <div className="flex items-center gap-4 py-1">
                  {/* Pixel Signal Strength Bars */}
                  <div className="flex items-end gap-[2px] h-4">
                    <div className={`w-2 h-1 border-[1px] border-[#1b1c1c] dark:border-[#71787c] ${spot.signalBars >= 1 ? 'bg-[#356574] dark:bg-[#baeafc]' : 'bg-transparent'}`} />
                    <div className={`w-2 h-2 border-[1px] border-[#1b1c1c] dark:border-[#71787c] ${spot.signalBars >= 2 ? 'bg-[#356574] dark:bg-[#baeafc]' : 'bg-transparent'}`} />
                    <div className={`w-2 h-3 border-[1px] border-[#1b1c1c] dark:border-[#71787c] ${spot.signalBars >= 3 ? 'bg-[#356574] dark:bg-[#baeafc]' : 'bg-transparent'}`} />
                    <div className={`w-2 h-4 border-[1px] border-[#1b1c1c] dark:border-[#71787c] ${spot.signalBars >= 4 ? 'bg-[#356574] dark:bg-[#baeafc]' : 'bg-transparent'}`} />
                  </div>

                  <div className="font-pixel text-[8px] space-y-1 text-[#1b1c1c] dark:text-[#fcf9f8]">
                    <p>USERS: <span>{spot.usersCount}</span>/{spot.maxUsers}</p>
                    <p>SPEED: <span>{spot.speedMbps}</span> Mbps</p>
                  </div>
                </div>

                {/* Progress bar / quota info */}
                <div className="space-y-1 mt-1">
                  {spot.dataUsageGB !== undefined ? (
                    <>
                      <div className="font-pixel text-[8px] text-[#71787c]">
                        DATA USAGE: {spot.dataUsageGB}GB / {spot.dataLimitGB || 10}GB
                      </div>
                      <div className="w-full h-3 border-[2px] border-[#1b1c1c] dark:border-[#71787c] bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                        <div 
                          className="h-full bg-[#356574] dark:bg-[#baeafc] progress-stepped"
                          style={{ width: `${Math.min(100, (spot.dataUsageGB / (spot.dataLimitGB || 10)) * 100)}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="font-pixel text-[8px] text-[#71787c]">
                        TIME REMAINING: {spot.timeRemainingMin || 12} MIN
                      </div>
                      <div className="w-full h-3 border-[2px] border-[#1b1c1c] dark:border-[#71787c] bg-[#f0eded] dark:bg-[#1b1c1c] p-0.5">
                        <div 
                          className="h-full bg-[#ba1a1a] progress-stepped"
                          style={{ width: '85%' }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. LAB HOTSPOTS SECTION */}
      <section className="space-y-2 pb-2">
        <div className="flex justify-between items-center">
          <h2 className="font-body text-[15px] font-bold text-[#1b1c1c] dark:text-[#fcf9f8] flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">science</span>
            LAB HOTSPOTS
          </h2>
          <span className="font-pixel text-[7px] text-[#71787c]">
            TAP TO AUTH
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {labHotspots.map((lab) => {
            const isUnlocked = lab.status === 'unlocked';
            const isConnected = lab.connected;

            return (
              <div
                key={lab.id}
                onClick={() => handleLabClick(lab.id)}
                className={`p-3 pixel-border flex items-center justify-between cursor-pointer pixel-active transition-all ${
                  isConnected
                    ? 'bg-[#b8efc8] dark:bg-[#1c5033] border-[#356949]'
                    : isUnlocked
                    ? 'bg-[#e4e2e1] dark:bg-[#303030]'
                    : 'bg-[#f0eded] dark:bg-[#252626] opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span 
                    className={`material-symbols-outlined text-[20px] ${
                      isUnlocked ? 'text-[#356949] dark:text-[#b8efc8]' : 'text-[#71787c]'
                    }`}
                    style={isUnlocked ? { fontVariationSettings: "'FILL' 1" } : {}}
                  >
                    {isUnlocked ? 'lock_open' : 'lock'}
                  </span>
                  <div>
                    <span className="font-pixel text-[11px] md:text-[12px] font-bold block text-[#1b1c1c] dark:text-[#fcf9f8]">
                      {lab.name}
                    </span>
                    <span className="font-pixel text-[7px] text-[#71787c] block mt-0.5">
                      {lab.speedMbps} Mbps • {lab.usersCount} users
                    </span>
                  </div>
                </div>

                <span className={`font-pixel text-[8px] px-2 py-1 border-[2px] ${
                  isUnlocked 
                    ? 'bg-[#356949] text-white border-[#1b1c1c]'
                    : 'bg-transparent text-[#71787c] border-[#71787c]'
                }`}>
                  {isUnlocked ? '[UNLOCKED]' : '[LOCKED]'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. REFRESH ACTION BUTTON */}
      <div className="flex justify-center pt-2 pb-6">
        <button
          onClick={refreshHotspots}
          disabled={isRefreshing}
          className={`w-full h-13 font-pixel text-[10px] md:text-[11px] px-6 py-3.5 pixel-border pixel-active transition-all flex items-center justify-center gap-2 ${
            isRefreshing
              ? 'bg-[#b8efc8] text-[#00210f]'
              : 'bg-[#356574] text-white hover:bg-[#2f5f6f]'
          }`}
        >
          {isRefreshing ? (
            <>
              <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
              <span>[ SCANNING & UPDATING... ]</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-[18px]">refresh</span>
              <span>[ REFRESH ]</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
