'use client';

interface WeatherAnimationProps {
  condition: string;
  size?: 'small' | 'medium' | 'large';
  isNight?: boolean;
}

export default function WeatherAnimation({ condition, size = 'medium', isNight = false }: WeatherAnimationProps) {
  const sizeClasses = {
    small: 'w-20 h-20',
    medium: 'w-28 h-28',
    large: 'w-36 h-36',
  };

  const renderAnimation = () => {
    // شب - ماه و ستاره
    if (isNight && condition === 'Clear') {
      return (
        <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
          {/* ستاره‌های چشمک‌زن معلق */}
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute animate-twinkle-float" style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${5 + Math.random() * 90}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${2 + Math.random() * 1}s`,
            }}>
              <div className="w-1 h-1 bg-white rounded-full" style={{
                boxShadow: '0 0 8px rgba(255,255,255,0.9), 0 0 16px rgba(255,255,255,0.5)',
              }}></div>
            </div>
          ))}
          
          {/* ستاره‌های چرخان دور ماه */}
          {[...Array(6)].map((_, i) => (
            <div key={`orbit-${i}`} className="absolute w-20 h-20 animate-orbit-moon" style={{
              animationDelay: `${i * 0.6}s`,
            }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-0.5 bg-white rounded-full" style={{
                boxShadow: '0 0 6px rgba(255,255,255,0.8)',
                transform: `rotate(${i * 60}deg) translateY(-35px)`,
              }}></div>
            </div>
          ))}
          
          {/* ماه واقعی */}
          <div className="w-14 h-14 rounded-full animate-float-gentle relative" style={{
            background: 'radial-gradient(circle at 30% 30%, #f8f9fa, #e9ecef 40%, #ced4da 70%, #adb5bd)',
            boxShadow: '0 8px 32px rgba(173, 181, 189, 0.4), 0 4px 16px rgba(173, 181, 189, 0.3), inset -3px -3px 8px rgba(0,0,0,0.2)',
          }}>
            {/* دهانه‌های ماه */}
            <div className="absolute top-2 left-3 w-2 h-2 rounded-full bg-gray-500 opacity-30"></div>
            <div className="absolute top-6 left-7 w-1.5 h-1.5 rounded-full bg-gray-500 opacity-25"></div>
            <div className="absolute top-4 left-9 w-1.5 h-1.5 rounded-full bg-gray-500 opacity-20"></div>
            <div className="absolute top-8 left-5 w-2.5 h-2.5 rounded-full bg-gray-500 opacity-25"></div>
            
            {/* اشعه نور ماه */}
            <div className="absolute inset-0 animate-moon-glow">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="absolute left-1/2 top-1/2 w-0.5 origin-bottom" style={{
                  height: '30px',
                  marginLeft: '-0.25px',
                  marginTop: '-15px',
                  transform: `rotate(${i * 45}deg)`,
                  background: `linear-gradient(to top, rgba(206,212,218,${0.25 - i * 0.015}), transparent)`,
                }}></div>
              ))}
            </div>
            
            {/* هاله نورانی */}
            <div className="absolute -inset-4 rounded-full bg-slate-300/20 blur-xl animate-moon-halo"></div>
            <div className="absolute -inset-2 rounded-full bg-slate-200/15 blur-lg animate-moon-halo" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>
      );
    }

    // خورشید
    if (condition === 'Clear') {
      return (
        <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
          {/* اشعه‌های چرخان خورشید */}
          <div className="absolute inset-0 animate-sun-rotate">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="absolute left-1/2 top-1/2 origin-bottom" style={{
                width: '3px',
                height: '28px',
                marginLeft: '-1.5px',
                marginTop: '-14px',
                transform: `rotate(${i * 30}deg)`,
                background: `linear-gradient(to top, #fbbf24, #fde047, transparent)`,
                borderRadius: '2px',
                opacity: 0.7,
              }} />
            ))}
          </div>
          
          {/* اشعه‌های ثابت پخش نور */}
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <div key={`static-${i}`} className="absolute left-1/2 top-1/2 origin-bottom animate-ray-spread" style={{
                width: '2px',
                height: '38px',
                marginLeft: '-1px',
                marginTop: '-19px',
                transform: `rotate(${i * 60}deg)`,
                background: 'linear-gradient(to top, rgba(251,191,36,0.5), rgba(254,243,199,0.2), transparent)',
                borderRadius: '1px',
                animationDelay: `${i * 0.2}s`,
              }}></div>
            ))}
          </div>
          
          {/* خورشید واقعی */}
          <div className="w-14 h-14 rounded-full animate-sun-pulse relative" style={{
            background: 'radial-gradient(circle at 35% 35%, #fef9c3, #fde047 30%, #fbbf24 60%, #f59e0b 85%, #ea580c)',
            boxShadow: '0 0 30px rgba(251, 191, 36, 0.6), 0 0 50px rgba(251, 191, 36, 0.4), 0 0 70px rgba(251, 191, 36, 0.2)',
          }}>
            {/* لایه درخشان داخلی */}
            <div className="absolute inset-1.5 rounded-full animate-sun-shimmer" style={{
              background: 'radial-gradient(circle at 40% 40%, #fffbeb, #fef3c7 50%, #fde68a)',
              opacity: 0.8,
            }}></div>
            
            {/* نقاط خورشیدی */}
            <div className="absolute top-3 left-4 w-1.5 h-1.5 rounded-full bg-orange-600 opacity-20"></div>
            <div className="absolute top-7 left-7 w-1 h-1 rounded-full bg-orange-600 opacity-15"></div>
            <div className="absolute top-5 left-9 w-1 h-1 rounded-full bg-orange-600 opacity-15"></div>
            
            {/* هاله نورانی */}
            <div className="absolute -inset-5 rounded-full bg-yellow-300/25 blur-xl animate-sun-halo"></div>
            <div className="absolute -inset-3 rounded-full bg-yellow-200/20 blur-lg animate-sun-halo" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      );
    }

    // ابری
    if (condition === 'Clouds') {
      return (
        <div className={`${sizeClasses[size]} relative`}>
          {/* ابر عقبی معلق با حرکت افقی */}
          <div className="absolute top-6 left-2 w-16 h-8 rounded-full opacity-50 animate-cloud-drift blur-sm" style={{
            background: 'linear-gradient(to bottom, #d1d5db, #9ca3af)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2), 0 4px 10px rgba(0,0,0,0.15)',
            animationDelay: '1s',
          }}></div>
          
          {/* ابر اصلی معلق با حرکت سه‌بعدی */}
          <div className="absolute top-2 left-4 animate-cloud-float-3d">
            <div className="relative w-20 h-10 rounded-full" style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 40%, #e5e7eb 100%)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2), 0 6px 15px rgba(0,0,0,0.15), inset 0 -2px 8px rgba(0,0,0,0.05)',
            }}>
              {/* قسمت‌های ابر با حرکت مستقل */}
              <div className="absolute -left-3 top-2 w-12 h-8 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #f3f4f6, #d1d5db)',
                boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
                animationDelay: '0.2s',
              }}></div>
              <div className="absolute -right-2 top-3 w-10 h-7 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #e5e7eb, #d1d5db)',
                boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
                animationDelay: '0.6s',
              }}></div>
              <div className="absolute left-4 -top-1 w-9 h-6 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #ffffff, #f3f4f6)',
                boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
                animationDelay: '0.4s',
              }}></div>
              <div className="absolute left-8 top-1 w-7 h-5 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #f9fafb, #e5e7eb)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                animationDelay: '0.8s',
              }}></div>
            </div>
          </div>
          
          {/* ابر جلویی کوچک معلق */}
          <div className="absolute top-8 left-8 w-12 h-6 rounded-full animate-cloud-drift opacity-70" style={{
            background: 'linear-gradient(135deg, #e5e7eb, #d1d5db)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
            animationDelay: '0.5s',
          }}></div>
          
          {/* ابر کوچک اضافی */}
          <div className="absolute top-4 left-12 w-8 h-4 rounded-full animate-cloud-drift opacity-60" style={{
            background: 'linear-gradient(135deg, #f3f4f6, #d1d5db)',
            boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
            animationDelay: '1.2s',
          }}></div>
        </div>
      );
    }

    // باران
    if (condition === 'Rain' || condition === 'Drizzle') {
      return (
        <div className={`${sizeClasses[size]} relative`}>
          {/* ابر بارانی معلق با حرکت */}
          <div className="absolute top-0 left-4 animate-cloud-float-3d">
            <div className="relative w-18 h-9 rounded-full" style={{
              background: 'linear-gradient(135deg, #6b7280, #4b5563 60%, #374151)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.35), 0 4px 12px rgba(0,0,0,0.25)',
            }}>
              <div className="absolute -left-2 top-1 w-12 h-7 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #9ca3af, #6b7280)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                animationDelay: '0.4s',
              }}></div>
              <div className="absolute -right-1 top-2 w-9 h-6 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #4b5563, #374151)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                animationDelay: '0.8s',
              }}></div>
              <div className="absolute left-3 -top-0.5 w-8 h-5 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #6b7280, #4b5563)',
                boxShadow: '0 3px 10px rgba(0,0,0,0.15)',
                animationDelay: '1.2s',
              }}></div>
            </div>
          </div>
          
          {/* قطرات باران واقعی که از ابر میان پایین */}
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute animate-rain-realistic" style={{
              left: `${10 + i * 7}%`,
              top: '32%',
              animationDelay: `${i * 0.08}s`,
              animationDuration: `${1.1 + (i % 3) * 0.15}s`,
            }}>
              {/* قطره با شکل واقعی */}
              <div className="relative">
                <div className="w-0.5 h-5 rounded-full" style={{
                  background: 'linear-gradient(to bottom, rgba(147,197,253,0.85), rgba(96,165,250,0.85), rgba(59,130,246,0.85))',
                  boxShadow: '0 2px 4px rgba(59,130,246,0.5)',
                }}></div>
                {/* سر قطره */}
                <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" style={{
                  background: 'radial-gradient(circle, rgba(191,219,254,0.85), rgba(147,197,253,0.85))',
                  boxShadow: '0 0 3px rgba(147,197,253,0.6)',
                }}></div>
              </div>
            </div>
          ))}
          
          {/* پاشش آب روی زمین */}
          {[...Array(8)].map((_, i) => (
            <div key={`splash-${i}`} className="absolute animate-rain-splash" style={{
              left: `${12 + i * 10}%`,
              bottom: '8%',
              animationDelay: `${i * 0.12}s`,
            }}>
              <div className="w-1.5 h-0.5 rounded-full bg-blue-300/50 blur-sm"></div>
            </div>
          ))}
        </div>
      );
    }

    // رعد و برق
    if (condition === 'Thunderstorm') {
      return (
        <div className={`${sizeClasses[size]} relative`}>
          {/* ابر تیره معلق با حرکت */}
          <div className="absolute top-0 left-4 animate-cloud-float-3d">
            <div className="relative w-20 h-10 rounded-full" style={{
              background: 'linear-gradient(135deg, #374151, #1f2937 60%, #111827)',
              boxShadow: '0 14px 40px rgba(0,0,0,0.6), 0 8px 20px rgba(0,0,0,0.4)',
            }}>
              <div className="absolute -left-3 top-1 w-14 h-8 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #4b5563, #374151)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                animationDelay: '0.2s',
              }}></div>
              <div className="absolute -right-2 top-2 w-11 h-7 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #1f2937, #111827)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                animationDelay: '0.5s',
              }}></div>
              <div className="absolute left-4 -top-0.5 w-9 h-6 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #374151, #1f2937)',
                boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
                animationDelay: '0.8s',
              }}></div>
            </div>
          </div>
          
          {/* برق با انیمیشن قوی‌تر */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 animate-lightning-strike">
            <svg className="w-7 h-14" fill="currentColor" viewBox="0 0 24 24" style={{
              filter: 'drop-shadow(0 0 16px rgba(253,224,71,1)) drop-shadow(0 0 28px rgba(253,224,71,0.8)) drop-shadow(0 0 40px rgba(253,224,71,0.4))',
              color: '#fef08a',
            }}>
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
            </svg>
          </div>
          
          {/* باران شدید واقعی که از ابر میاد پایین */}
          {[...Array(14)].map((_, i) => (
            <div key={i} className="absolute animate-rain-storm" style={{
              left: `${10 + i * 6.5}%`,
              top: '38%',
              animationDelay: `${i * 0.035}s`,
            }}>
              <div className="relative">
                <div className="w-1 h-8 rounded-full" style={{
                  background: 'linear-gradient(to bottom, rgba(191,219,254,0.95), rgba(96,165,250,0.95), rgba(59,130,246,0.95))',
                  boxShadow: '0 2px 8px rgba(96,165,250,0.7), 0 0 12px rgba(147,197,253,0.5)',
                }}></div>
              </div>
            </div>
          ))}
          
          {/* فلش نور قوی */}
          <div className="absolute inset-0 bg-yellow-100/60 rounded-full opacity-0 animate-lightning-flash blur-2xl"></div>
          <div className="absolute inset-2 bg-yellow-200/40 rounded-full opacity-0 animate-lightning-flash blur-xl" style={{ animationDelay: '0.05s' }}></div>
        </div>
      );
    }

    // برف
    if (condition === 'Snow') {
      return (
        <div className={`${sizeClasses[size]} relative`}>
          {/* ابر برفی معلق با حرکت */}
          <div className="absolute top-0 left-4 animate-cloud-float-3d">
            <div className="relative w-18 h-9 rounded-full" style={{
              background: 'linear-gradient(135deg, #f9fafb, #f3f4f6 50%, #e5e7eb)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.15), 0 4px 10px rgba(0,0,0,0.1)',
            }}>
              <div className="absolute -left-2 top-1 w-12 h-7 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #ffffff, #f3f4f6)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                animationDelay: '0.5s',
              }}></div>
              <div className="absolute -right-1 top-2 w-9 h-6 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #e5e7eb, #d1d5db)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                animationDelay: '1s',
              }}></div>
              <div className="absolute left-3 -top-0.5 w-7 h-5 rounded-full animate-cloud-puff" style={{
                background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                boxShadow: '0 3px 10px rgba(0,0,0,0.06)',
                animationDelay: '1.5s',
              }}></div>
            </div>
          </div>
          
          {/* دانه‌های برف واقعی که از ابر میان پایین */}
          {[...Array(16)].map((_, i) => (
            <div key={i} className="absolute animate-snowflake-fall" style={{
              left: `${6 + (i * 5.5)}%`,
              top: '28%',
              animationDelay: `${i * 0.12}s`,
              animationDuration: `${3.5 + (i % 4) * 0.4}s`,
            }}>
              <div className="relative animate-snowflake-spin" style={{
                animationDuration: `${3 + (i % 3) * 0.6}s`,
              }}>
                {/* دانه برف ساده */}
                <div className="w-2 h-2 relative" style={{
                  filter: 'drop-shadow(0 0 3px rgba(255,255,255,0.8)) drop-shadow(0 1px 3px rgba(0,0,0,0.08))',
                }}>
                  <div className="absolute inset-0 bg-white rounded-full"></div>
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/80 -translate-y-1/2"></div>
                  <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white/80 -translate-x-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // مه
    if (condition === 'Mist' || condition === 'Fog' || condition === 'Haze') {
      return (
        <div className={`${sizeClasses[size]} relative overflow-hidden`}>
          {/* لایه‌های مه معلق */}
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute w-full h-2.5 rounded-full animate-fog-layer blur-lg" style={{
              top: `${12 + i * 14}%`,
              background: `linear-gradient(90deg, transparent, rgba(156,163,175,${0.2 + (i % 2) * 0.12}), transparent)`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${7 + (i % 3) * 0.8}s`,
            }} />
          ))}
          
          {/* ذرات مه معلق */}
          {[...Array(12)].map((_, i) => (
            <div key={`particle-${i}`} className="absolute animate-fog-particle" style={{
              left: `${8 + i * 7.5}%`,
              top: `${15 + (i % 5) * 15}%`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${5.5 + (i % 4) * 0.6}s`,
            }}>
              <div className="w-1.5 h-1.5 bg-gray-300/40 rounded-full blur-sm" style={{
                boxShadow: '0 0 6px rgba(156,163,175,0.3)',
              }}></div>
            </div>
          ))}
          
          {/* ابرهای مه کوچک */}
          {[...Array(4)].map((_, i) => (
            <div key={`cloud-${i}`} className="absolute animate-fog-cloud" style={{
              left: `${12 + i * 22}%`,
              top: `${22 + i * 14}%`,
              animationDelay: `${i * 0.4}s`,
            }}>
              <div className="w-10 h-5 rounded-full bg-gray-400/25 blur-xl"></div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className={`${sizeClasses[size]} relative`}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full animate-pulse-sun" style={{
          background: 'radial-gradient(circle at 32% 32%, #93c5fd, #3b82f6 55%, #2563eb)',
          boxShadow: '0 8px 32px rgba(59,130,246,0.5)',
        }}></div>
      </div>
    );
  };

  return (
    <div className="flex items-center justify-center">
      {renderAnimation()}
    </div>
  );
}
