import { AlertTriangle, Users, Home, Phone, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

interface EmergencyResponseProps {
  disasterType: string;
  overallRisk: number;
  criticalZones: number;
  highZones: number;
}

export function EmergencyResponse({ 
  disasterType, 
  overallRisk, 
  criticalZones,
  highZones 
}: EmergencyResponseProps) {
  const riskPercentage = Math.round(overallRisk * 100);
  
  const getRecommendations = () => {
    const affectedZones = criticalZones + highZones;
    const estimatedPopulation = affectedZones * 50; // Estimate 50 people per zone
    const shelterCapacity = 1200;
    
    if (overallRisk < 0.3) {
      return {
        level: 'Low Risk - Monitor',
        color: 'green',
        actions: [
          'Continue normal monitoring protocols',
          'Review emergency response plans',
          'Ensure communication systems are operational'
        ]
      };
    }
    
    if (overallRisk < 0.5) {
      return {
        level: 'Medium Risk - Prepare',
        color: 'yellow',
        actions: [
          `Alert ${estimatedPopulation} residents in ${affectedZones} high-risk zones`,
          'Pre-position emergency supplies',
          'Activate early warning systems',
          `Prepare shelters - capacity available: ${shelterCapacity} people`
        ]
      };
    }
    
    if (overallRisk < 0.75) {
      return {
        level: 'High Risk - Evacuate',
        color: 'orange',
        actions: [
          `IMMEDIATE: Evacuate ${estimatedPopulation} people from Zones ${getZoneNumbers(affectedZones)}`,
          `Deploy emergency teams to ${criticalZones} critical zones`,
          `Shelter capacity available: ${shelterCapacity} people`,
          'Establish emergency communication channels',
          'Deploy medical teams to evacuation centers'
        ]
      };
    }
    
    return {
      level: 'Critical Risk - Emergency Action',
      color: 'red',
      actions: [
        `URGENT: Mandatory evacuation of ${estimatedPopulation}+ residents`,
        `${criticalZones} critical zones require immediate response`,
        `Shelter capacity: ${shelterCapacity} people - requesting additional facilities`,
        'Activate all emergency response units',
        'Coordinate with state/national disaster management',
        'Establish evacuation routes and traffic control'
      ]
    };
  };
  
  const getZoneNumbers = (count: number): string => {
    const zones = [];
    for (let i = 1; i <= Math.min(count, 5); i++) {
      zones.push(i);
    }
    return zones.join(', ') + (count > 5 ? `, and ${count - 5} more` : '');
  };
  
  const getDisasterSpecificInfo = () => {
    switch (disasterType) {
      case 'flood':
        return {
          icon: '🌊',
          warning: 'Flash flood warning in effect',
          tips: [
            'Move to higher ground immediately',
            'Avoid walking/driving through flood water',
            'Turn off utilities if instructed'
          ]
        };
      case 'landslide':
        return {
          icon: '⛰️',
          warning: 'Landslide risk assessment active',
          tips: [
            'Stay away from slopes and hillsides',
            'Listen for unusual sounds (trees cracking, boulders)',
            'Move perpendicular to landslide path'
          ]
        };
      case 'heatwave':
        return {
          icon: '🌡️',
          warning: 'Extreme heat advisory',
          tips: [
            'Stay hydrated and avoid outdoor activities',
            'Check on vulnerable populations',
            'Use cooling centers if available'
          ]
        };
      case 'cyclone':
        return {
          icon: '🌀',
          warning: 'Cyclone watch in effect',
          tips: [
            'Secure loose outdoor items',
            'Board up windows if necessary',
            'Stay indoors away from windows'
          ]
        };
      default:
        return {
          icon: '⚠️',
          warning: 'General disaster alert',
          tips: ['Follow official instructions', 'Stay informed', 'Keep emergency kit ready']
        };
    }
  };
  
  const recommendations = getRecommendations();
  const disasterInfo = getDisasterSpecificInfo();
  
  const colorClasses = {
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-900',
      badge: 'bg-green-100 text-green-700',
      icon: 'text-green-600'
    },
    yellow: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-900',
      badge: 'bg-yellow-100 text-yellow-700',
      icon: 'text-yellow-600'
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-900',
      badge: 'bg-orange-100 text-orange-700',
      icon: 'text-orange-600'
    },
    red: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-900',
      badge: 'bg-red-100 text-red-700',
      icon: 'text-red-600'
    }
  };
  
  const colors = colorClasses[recommendations.color as keyof typeof colorClasses];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Alert Level */}
      <div className={`p-4 rounded-xl border-2 ${colors.bg} ${colors.border}`}>
        <div className="flex items-start gap-3">
          <AlertTriangle className={`${colors.icon} mt-1`} size={24} />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className={`font-bold text-lg ${colors.text}`}>{recommendations.level}</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colors.badge}`}>
                {disasterInfo.icon} {disasterType.charAt(0).toUpperCase() + disasterType.slice(1)}
              </span>
            </div>
            <p className={`text-sm ${colors.text} font-medium`}>{disasterInfo.warning}</p>
          </div>
        </div>
      </div>
      
      {/* Recommended Actions */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Navigation className="text-blue-600" size={20} />
          <h3 className="font-bold text-gray-900">Recommended Actions</h3>
        </div>
        <ul className="space-y-3">
          {recommendations.actions.map((action, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3 text-sm text-gray-700"
            >
              <div className={`mt-0.5 w-6 h-6 rounded-full ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                <span className={`text-xs font-bold ${colors.text}`}>{index + 1}</span>
              </div>
              <span className="flex-1">{action}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      
      {/* Safety Tips */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Users className="text-blue-600" size={20} />
          <h3 className="font-bold text-gray-900">Safety Guidelines - {disasterType.charAt(0).toUpperCase() + disasterType.slice(1)}</h3>
        </div>
        <ul className="space-y-2">
          {disasterInfo.tips.map((tip, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-blue-600 mt-0.5">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Emergency Contacts */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Phone className="text-purple-600" size={18} />
          <h3 className="font-bold text-sm text-gray-900">Emergency Contacts</h3>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white/80 rounded-lg p-2">
            <div className="font-semibold text-gray-900">Disaster Helpline</div>
            <div className="text-purple-600 font-bold">1070</div>
          </div>
          <div className="bg-white/80 rounded-lg p-2">
            <div className="font-semibold text-gray-900">Emergency</div>
            <div className="text-purple-600 font-bold">112</div>
          </div>
          <div className="bg-white/80 rounded-lg p-2">
            <div className="font-semibold text-gray-900">Fire Service</div>
            <div className="text-purple-600 font-bold">101</div>
          </div>
          <div className="bg-white/80 rounded-lg p-2">
            <div className="font-semibold text-gray-900">Medical</div>
            <div className="text-purple-600 font-bold">102</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
