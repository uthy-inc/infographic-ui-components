import React from 'react';
import InfographicCard from './InfographicCard';

const InfographicTemplate = () => {
  const cardData = [
    {
      number: '01',
      title: 'LOREM IPSUM',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
      iconType: 'monitor',
      colorScheme: 'orange'
    },
    {
      number: '02',
      title: 'LOREM IPSUM',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
      iconType: 'rocket',
      colorScheme: 'yellow'
    },
    {
      number: '03',
      title: 'LOREM IPSUM',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
      iconType: 'chart',
      colorScheme: 'teal'
    },
    {
      number: '04',
      title: 'LOREM IPSUM',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
      iconType: 'search',
      colorScheme: 'blue'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">INFOGRAPHIC TEMPLATE</h1>
          <div className="flex justify-center space-x-2 mt-4">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
            <div className="w-2 h-2 bg-blue-900 rounded-full"></div>
          </div>
        </div>
        
        {/* Cards container */}
        <div className="flex flex-wrap justify-center lg:justify-between items-start">
          {cardData.map((card, index) => (
            <InfographicCard
              key={index}
              number={card.number}
              title={card.title}
              description={card.description}
              iconType={card.iconType}
              colorScheme={card.colorScheme}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfographicTemplate;

