import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CloudRain, 
  Droplet, 
  Mountain, 
  TrendingUp, 
  Play, 
  AlertTriangle,
  Activity,
  MapPin,
  BarChart3,
  Settings,
  Sparkles,
  Info,
  Flame,
  Wind
} from 'lucide-react';
import { DisasterMap } from './components/DisasterMap';
import { ParameterSlider } from './components/ParameterSlider';
import { StatCard } from './components/StatCard';
import { RiskChart } from './components/RiskChart';
import { HistoricalChart } from './components/HistoricalChart';
import { EmergencyResponse } from './components/EmergencyResponse';
import * as Tabs from '@radix-ui/react-tabs';
import * as Dialog from '@radix-ui/react-dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from './components/ui/select';
import { toast, Toaster } from 'sonner';

interface EnvironmentalParams {
  rainfall: number;
  soilMoisture: number;
  elevation: number;
  slope: number;
}

interface RiskPoint {
  lat: number;
  lng: number;
  riskLevel: number;
  riskCategory: 'low' | 'medium' | 'high' | 'critical';
}

type DisasterType = 'flood' | 'landslide' | 'heatwave' | 'cyclone';

function App() {
  const [params, setParams] = useState<EnvironmentalParams>({
    rainfall: 50,
    soilMoisture: 40,
    elevation: 600,
    slope: 15
  });

  const [riskPoints, setRiskPoints] = useState<RiskPoint[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [overallRisk, setOverallRisk] = useState(0);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showInfo, setShowInfo] = useState(false);
  const [disasterType, setDisasterType] = useState<DisasterType>('flood');

  // Dehradun coordinates
  const mapCenter: [number, number] = [30.3165, 78.0322];

  // Historical data for charts
  const historicalData = [
    { date: 'Jan', rainfall: 25, soilMoisture: 30, riskScore: 15 },
    { date: 'Feb', rainfall: 30, soilMoisture: 35, riskScore: 20 },
    { date: 'Mar', rainfall: 45, soilMoisture: 40, riskScore: 35 },
    { date: 'Apr', rainfall: 60, soilMoisture: 55, riskScore: 50 },
    { date: 'May', rainfall: 75, soilMoisture: 65, riskScore: 65 },
    { date: 'Jun', rainfall: 90, soilMoisture: 80, riskScore: 80 }
  ];

  const calculateRiskScore = (
    rainfall: number,
    soilMoisture: number,
    elevation: number,
    slope: number,
    disaster: DisasterType = disasterType
  ): number => {
    // Base weights that vary by disaster type
    let rainfallWeight = 0.35;
    let soilMoistureWeight = 0.25;
    let slopeWeight = 0.30;
    let elevationWeight = -0.10;

    // Adjust weights based on disaster type
    switch (disaster) {
      case 'flood':
        rainfallWeight = 0.45; // Rainfall is most important for floods
        soilMoistureWeight = 0.30;
        slopeWeight = 0.15;
        elevationWeight = -0.20; // Higher elevation reduces flood risk
        break;
      case 'landslide':
        rainfallWeight = 0.25;
        soilMoistureWeight = 0.30;
        slopeWeight = 0.45; // Slope is most important for landslides
        elevationWeight = 0.05; // Higher elevation can increase landslide risk
        break;
      case 'heatwave':
        rainfallWeight = -0.30; // Less rain increases heatwave risk
        soilMoistureWeight = -0.25; // Dry soil increases heatwave risk
        slopeWeight = 0.10;
        elevationWeight = -0.15; // Higher elevation reduces heat
        break;
      case 'cyclone':
        rainfallWeight = 0.40;
        soilMoistureWeight = 0.20;
        slopeWeight = 0.20;
        elevationWeight = -0.25; // Coastal/low elevation areas more at risk
        break;
    }

    const normalizedRainfall = rainfall / 100;
    const normalizedSoil = soilMoisture / 100;
    const normalizedSlope = slope / 45;
    const normalizedElevation = elevation / 3000;

    const riskScore = (
      (normalizedRainfall * rainfallWeight) +
      (normalizedSoil * soilMoistureWeight) +
      (normalizedSlope * slopeWeight) +
      (normalizedElevation * elevationWeight)
    );

    return Math.max(0, Math.min(1, riskScore));
  };

  const getRiskCategory = (risk: number): 'low' | 'medium' | 'high' | 'critical' => {
    if (risk < 0.3) return 'low';
    if (risk < 0.5) return 'medium';
    if (risk < 0.75) return 'high';
    return 'critical';
  };

  const generateRiskPoints = () => {
    const points: RiskPoint[] = [];
    const baseRisk = calculateRiskScore(
      params.rainfall,
      params.soilMoisture,
      params.elevation,
      params.slope
    );

    for (let i = 0; i < 50; i++) {
      const latOffset = (Math.random() - 0.5) * 0.15;
      const lngOffset = (Math.random() - 0.5) * 0.15;
      const variation = (Math.random() - 0.5) * 0.3;
      const pointRisk = Math.max(0, Math.min(1, baseRisk + variation));

      points.push({
        lat: mapCenter[0] + latOffset,
        lng: mapCenter[1] + lngOffset,
        riskLevel: pointRisk,
        riskCategory: getRiskCategory(pointRisk)
      });
    }

    return points;
  };

  const runSimulation = async () => {
    setIsSimulating(true);
    toast.loading('Running disaster simulation...', { id: 'simulation' });

    await new Promise(resolve => setTimeout(resolve, 2000));

    const points = generateRiskPoints();
    setRiskPoints(points);

    const avgRisk = points.reduce((sum, p) => sum + p.riskLevel, 0) / points.length;
    setOverallRisk(avgRisk);

    setIsSimulating(false);
    toast.success('Simulation complete!', { id: 'simulation' });
  };

  const riskDistribution = riskPoints.reduce(
    (acc, point) => {
      acc[point.riskCategory]++;
      return acc;
    },
    { low: 0, medium: 0, high: 0, critical: 0 }
  );

  const chartData = [
    { name: 'Low Risk', value: riskDistribution.low, color: '#22c55e' },
    { name: 'Medium Risk', value: riskDistribution.medium, color: '#fbbf24' },
    { name: 'High Risk', value: riskDistribution.high, color: '#ef4444' },
    { name: 'Critical Risk', value: riskDistribution.critical, color: '#9333ea' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-xl shadow-lg">
                <Activity className="text-white" size={28} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Digital Disaster Twin
                </h1>
                <p className="text-sm text-gray-600">Dehradun Risk Assessment Platform</p>
              </div>
            </div>
            
            <button
              onClick={() => setShowInfo(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors"
            >
              <Info size={18} />
              <span className="text-sm font-medium">About</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <Tabs.List className="flex gap-2 mb-6 bg-white/80 backdrop-blur-md p-1.5 rounded-xl shadow-sm border border-gray-200">
            <Tabs.Trigger
              value="dashboard"
              className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 data-[state=inactive]:hover:bg-gray-100"
            >
              <div className="flex items-center justify-center gap-2">
                <BarChart3 size={18} />
                Dashboard
              </div>
            </Tabs.Trigger>
            <Tabs.Trigger
              value="simulation"
              className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 data-[state=inactive]:hover:bg-gray-100"
            >
              <div className="flex items-center justify-center gap-2">
                <Settings size={18} />
                Simulation
              </div>
            </Tabs.Trigger>
            <Tabs.Trigger
              value="analytics"
              className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=inactive]:text-gray-600 data-[state=inactive]:hover:bg-gray-100"
            >
              <div className="flex items-center justify-center gap-2">
                <Activity size={18} />
                Analytics
              </div>
            </Tabs.Trigger>
          </Tabs.List>

          {/* Dashboard Tab */}
          <Tabs.Content value="dashboard" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <StatCard
                title="Overall Risk Level"
                value={`${Math.round(overallRisk * 100)}%`}
                icon={AlertTriangle}
                color="text-orange-600"
                bgColor="bg-orange-50"
                delay={0}
              />
              <StatCard
                title="Monitored Areas"
                value={riskPoints.length || 0}
                icon={MapPin}
                color="text-blue-600"
                bgColor="bg-blue-50"
                delay={0.1}
              />
              <StatCard
                title="Critical Zones"
                value={riskDistribution.critical}
                icon={AlertTriangle}
                color="text-purple-600"
                bgColor="bg-purple-50"
                delay={0.2}
              />
              <StatCard
                title="Last Updated"
                value="Live"
                icon={Sparkles}
                color="text-green-600"
                bgColor="bg-green-50"
                delay={0.3}
              />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-4 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">Risk Visualization Map</h2>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={16} />
                    Dehradun, India
                  </div>
                </div>
                <div className="h-[500px] rounded-xl overflow-hidden">
                  <DisasterMap riskPoints={riskPoints} center={mapCenter} zoom={12} />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-2xl shadow-xl p-4 border border-gray-200"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Risk Distribution</h2>
                {riskPoints.length > 0 ? (
                  <RiskChart data={chartData} />
                ) : (
                  <div className="h-[280px] flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <Activity size={48} className="mx-auto mb-2 opacity-50" />
                      <p>Run simulation to see data</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </Tabs.Content>

          {/* Simulation Tab */}
          <Tabs.Content value="simulation" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-1 space-y-6"
              >
                {/* Disaster Type Selector */}
                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="text-purple-600" size={20} />
                    <h3 className="font-semibold text-gray-800">Disaster Type</h3>
                  </div>
                  <Select value={disasterType} onValueChange={(value) => setDisasterType(value as DisasterType)}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select disaster type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="flood">
                        <div className="flex items-center gap-2">
                          <CloudRain size={16} className="text-blue-600" />
                          <span>Flood</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="landslide">
                        <div className="flex items-center gap-2">
                          <Mountain size={16} className="text-amber-600" />
                          <span>Landslide</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="heatwave">
                        <div className="flex items-center gap-2">
                          <Flame size={16} className="text-red-600" />
                          <span>Heatwave</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="cyclone">
                        <div className="flex items-center gap-2">
                          <Wind size={16} className="text-indigo-600" />
                          <span>Cyclone</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Environmental Parameters */}
                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                    <Settings size={24} />
                    Environmental Parameters
                  </h2>

                  <div className="space-y-6">
                    <ParameterSlider
                      label="Rainfall"
                      value={params.rainfall}
                      onChange={(val) => setParams({ ...params, rainfall: val })}
                      min={0}
                      max={100}
                      unit="mm"
                      icon={<CloudRain size={20} />}
                      color="bg-blue-500"
                    />

                    <ParameterSlider
                      label="Soil Moisture"
                      value={params.soilMoisture}
                      onChange={(val) => setParams({ ...params, soilMoisture: val })}
                      min={0}
                      max={100}
                      unit="%"
                      icon={<Droplet size={20} />}
                      color="bg-green-500"
                    />

                    <ParameterSlider
                      label="Elevation"
                      value={params.elevation}
                      onChange={(val) => setParams({ ...params, elevation: val })}
                      min={0}
                      max={3000}
                      step={10}
                      unit="m"
                      icon={<Mountain size={20} />}
                      color="bg-purple-500"
                    />

                    <ParameterSlider
                      label="Slope"
                      value={params.slope}
                      onChange={(val) => setParams({ ...params, slope: val })}
                      min={0}
                      max={45}
                      unit="°"
                      icon={<TrendingUp size={20} />}
                      color="bg-orange-500"
                    />
                  </div>

                  <button
                    onClick={runSimulation}
                    disabled={isSimulating}
                    className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSimulating ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Simulating...
                      </>
                    ) : (
                      <>
                        <Play size={20} />
                        Run Simulation
                      </>
                    )}
                  </button>
                </div>

                {/* AI Prediction Label */}
                {riskPoints.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-6 border border-indigo-400 text-white"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles size={20} className="animate-pulse" />
                      <h3 className="font-bold">AI Risk Prediction</h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm opacity-90 mb-1">
                          {disasterType.charAt(0).toUpperCase() + disasterType.slice(1)} Risk Probability
                        </div>
                        <div className="text-4xl font-bold">
                          {Math.round(overallRisk * 100)}%
                        </div>
                      </div>
                      <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${overallRisk * 100}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            overallRisk < 0.3 ? 'bg-green-400' :
                            overallRisk < 0.5 ? 'bg-yellow-400' :
                            overallRisk < 0.75 ? 'bg-orange-400' :
                            'bg-red-400'
                          }`}
                        />
                      </div>
                      <div className="text-xs opacity-75 pt-2">
                        🤖 AI-Powered Analysis • Based on {riskPoints.length} data points
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2 space-y-6"
              >
                {/* Simulation Results Map */}
                <div className="bg-white rounded-2xl shadow-xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">Simulation Results</h2>
                    {riskPoints.length > 0 && (
                      <div className="text-sm">
                        <span className="text-gray-600">Avg Risk: </span>
                        <span className={`font-bold ${
                          overallRisk < 0.3 ? 'text-green-600' :
                          overallRisk < 0.5 ? 'text-yellow-600' :
                          overallRisk < 0.75 ? 'text-orange-600' :
                          'text-red-600'
                        }`}>
                          {Math.round(overallRisk * 100)}%
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="h-[500px] rounded-xl overflow-hidden">
                    <DisasterMap riskPoints={riskPoints} center={mapCenter} zoom={12} />
                  </div>
                </div>

                {/* Emergency Response Panel */}
                {riskPoints.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200"
                  >
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <AlertTriangle className="text-orange-600" size={24} />
                      Emergency Response Recommendations
                    </h2>
                    <EmergencyResponse
                      disasterType={disasterType}
                      overallRisk={overallRisk}
                      criticalZones={riskDistribution.critical}
                      highZones={riskDistribution.high}
                    />
                  </motion.div>
                )}
              </motion.div>
            </div>
          </Tabs.Content>

          {/* Analytics Tab */}
          <Tabs.Content value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Historical Trends</h2>
                <HistoricalChart data={historicalData} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Risk Assessment Summary</h2>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-green-900">Low Risk Zones</span>
                      <span className="text-2xl font-bold text-green-600">{riskDistribution.low}</span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(riskDistribution.low / (riskPoints.length || 1)) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-yellow-900">Medium Risk Zones</span>
                      <span className="text-2xl font-bold text-yellow-600">{riskDistribution.medium}</span>
                    </div>
                    <div className="w-full bg-yellow-200 rounded-full h-2">
                      <div 
                        className="bg-yellow-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(riskDistribution.medium / (riskPoints.length || 1)) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-orange-900">High Risk Zones</span>
                      <span className="text-2xl font-bold text-orange-600">{riskDistribution.high}</span>
                    </div>
                    <div className="w-full bg-orange-200 rounded-full h-2">
                      <div 
                        className="bg-orange-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(riskDistribution.high / (riskPoints.length || 1)) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-purple-900">Critical Risk Zones</span>
                      <span className="text-2xl font-bold text-purple-600">{riskDistribution.critical}</span>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(riskDistribution.critical / (riskPoints.length || 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </main>

      {/* Info Dialog */}
      <Dialog.Root open={showInfo} onOpenChange={setShowInfo}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto z-50">
            <Dialog.Title className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Digital Disaster Twin Platform
            </Dialog.Title>
            <Dialog.Description className="space-y-4 text-gray-700">
              <p>
                This platform creates a <strong>Digital Twin</strong> of Dehradun's geographic environment to simulate and predict disaster risks using real-world environmental parameters.
              </p>
              
              <div>
                <h3 className="font-semibold text-lg mb-2 text-gray-900">Key Features:</h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>Real-time environmental parameter control (Rainfall, Soil Moisture, Elevation, Slope)</li>
                  <li>Advanced risk calculation algorithms</li>
                  <li>Interactive map visualization with risk zones</li>
                  <li>Historical trend analysis</li>
                  <li>Risk distribution analytics</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2 text-gray-900">How It Works:</h3>
                <ol className="list-decimal list-inside space-y-2 ml-2">
                  <li>Adjust environmental parameters using the sliders</li>
                  <li>Click "Run Simulation" to calculate disaster risks</li>
                  <li>View risk zones on the interactive map</li>
                  <li>Analyze risk distribution and trends</li>
                </ol>
              </div>

              <p className="text-sm text-gray-600 pt-4 border-t">
                Developed for disaster preparedness and decision support systems. This tool helps authorities identify vulnerable zones and plan preventive actions.
              </p>
            </Dialog.Description>
            <Dialog.Close asChild>
              <button className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                Got it!
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

export default App;