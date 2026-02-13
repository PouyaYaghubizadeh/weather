import { FC, FormEvent } from 'react';

interface City {
  name: string;
  admin1?: string;
  country: string;
}

interface SearchBoxProps {
  value: string;
  loading: boolean;
  suggestions: City[];
  showSuggestions: boolean;
  onChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onSelectCity: (cityName: string) => void;
  onFocus: () => void;
}

export const SearchBox: FC<SearchBoxProps> = ({
  value,
  loading,
  suggestions,
  showSuggestions,
  onChange,
  onSubmit,
  onSelectCity,
  onFocus,
}) => {
  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-full">
      <div className="relative group w-full">
        <div className="absolute -inset-0.5 bg-blue-500 rounded-full opacity-30 group-hover:opacity-50 blur transition duration-300"></div>
        <div className="relative flex items-center w-full">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={onFocus}
            placeholder="جستجوی شهر... (مثلاً: تهران، Tehran، لندن، London)"
            className="w-full max-w-full pl-16 sm:pl-20 pr-4 sm:pr-6 py-4 sm:py-5 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-full focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 text-white placeholder-gray-300 text-base sm:text-lg font-medium transition-all duration-300 hover:bg-white/15 hover:border-white/30"
            disabled={loading}
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={loading || !value.trim()}
            className="absolute left-1.5 sm:left-2 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:opacity-50 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            aria-label="جستجو"
          >
            {loading ? (
              <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-3 bg-gray-900/95 backdrop-blur-xl border-2 border-white/20 rounded-2xl shadow-2xl max-h-80 overflow-y-auto">
          {suggestions.map((city, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onSelectCity(city.name)}
              className="w-full px-4 sm:px-6 py-3 sm:py-4 text-right hover:bg-white/10 border-b border-white/10 last:border-b-0 transition-all duration-200 group"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 group-hover:text-blue-300 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-base sm:text-lg group-hover:text-blue-300 transition-colors truncate">{city.name}</div>
                  <div className="text-xs sm:text-sm text-gray-400 truncate">
                    {city.admin1 && `${city.admin1}, `}{city.country}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </form>
  );
};
