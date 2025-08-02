import React from 'react';
import { Monitor, Rocket, BarChart3, Search } from 'lucide-react';

const InfographicCard = ({ number, title, description, iconType, colorScheme }) => {
  const getIcon = (type) => {
    const iconProps = { size: 32, className: "text-gray-600" };
    switch (type) {
      case 'monitor':
        return <Monitor {...iconProps} />;
      case 'rocket':
        return <Rocket {...iconProps} />;
      case 'chart':
        return <BarChart3 {...iconProps} />;
      case 'search':
        return <Search {...iconProps} />;
      default:
        return <Monitor {...iconProps} />;
    }
  };

  const getColorClasses = (scheme) => {
    switch (scheme) {
      case 'orange':
        return {
          topAccent: 'bg-orange-500',
          bottomAccent: 'bg-orange-500',
        };
      case 'yellow':
        return {
          topAccent: 'bg-yellow-500',
          bottomAccent: 'bg-yellow-500',
        };
      case 'teal':
        return {
          topAccent: 'bg-teal-500',
          bottomAccent: 'bg-teal-500',
        };
      case 'blue':
        return {
          topAccent: 'bg-blue-900',
          bottomAccent: 'bg-blue-900',
        };
      default:
        return {
          topAccent: 'bg-gray-500',
          bottomAccent: 'bg-gray-500',
        };
    }
  };

  const colors = getColorClasses(colorScheme);

  return (
    <div className="relative w-64 h-80 mx-4 mb-8">
      {/* Top colored accent */}
      <div className={`absolute top-0 left-4 right-4 h-16 ${colors.topAccent} rounded-t-2xl z-10`}></div>
      
      {/* Number indicator */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-lg font-bold text-gray-700 z-20 shadow-md">
        {number}
      </div>
      
      {/* Main card body */}
      <div className="absolute top-8 left-0 right-0 bottom-8 bg-white rounded-2xl shadow-lg z-0 p-6 pt-12">
        <div className="flex flex-col h-full">
          {/* Title */}
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
            {title}
          </h3>
          
          {/* Description */}
          <p className="text-sm text-gray-600 mb-6 flex-grow text-center leading-relaxed">
            {description}
          </p>
          
          {/* Icon */}
          <div className="flex justify-center mb-4">
            {getIcon(iconType)}
          </div>
        </div>
      </div>
      
      {/* Bottom colored accent - angled shape */}
      <div className={`absolute bottom-0 right-0 w-20 h-20 ${colors.bottomAccent} z-10`}
           style={{
             clipPath: 'polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)',
             borderBottomRightRadius: '1rem'
           }}>
      </div>
    </div>
  );
};

export default InfographicCard;

