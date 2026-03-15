import * as Slider from '@radix-ui/react-slider';

interface ParameterSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  icon?: React.ReactNode;
  color?: string;
}

export function ParameterSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  icon,
  color = 'bg-blue-500'
}: ParameterSliderProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <div className="text-gray-700">{icon}</div>}
          <label className="text-sm font-medium text-gray-700">{label}</label>
        </div>
        <span className="text-sm font-semibold text-gray-900">
          {value}{unit}
        </span>
      </div>
      
      <Slider.Root
        className="relative flex items-center select-none touch-none w-full h-5"
        value={[value]}
        onValueChange={(values) => onChange(values[0])}
        min={min}
        max={max}
        step={step}
      >
        <Slider.Track className="bg-gray-200 relative grow rounded-full h-2">
          <Slider.Range className={`absolute ${color} rounded-full h-full`} />
        </Slider.Track>
        <Slider.Thumb
          className={`block w-5 h-5 ${color} shadow-lg rounded-full hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-transform cursor-grab active:cursor-grabbing`}
          aria-label={label}
        />
      </Slider.Root>
    </div>
  );
}
