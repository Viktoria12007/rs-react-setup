import type { Units } from '../../types/types.ts';
import type { ChangeEvent } from 'react';

interface ISelectUnitsProps {
  units: Units;
  onUnitsChange: (event: ChangeEvent<HTMLSelectElement>) => void;
}

export default function SelectUnits({ units, onUnitsChange }: ISelectUnitsProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-slate-300" htmlFor="units">
        Units
      </label>
      <select
        id="units"
        className="hover:cursor-pointer h-11 rounded-lg border border-slate-600 bg-slate-800 px-3"
        value={units}
        onChange={onUnitsChange}
      >
        <option value="metric">Metric (°C)</option>
        <option value="imperial">Imperial (°F)</option>
      </select>
    </div>
  );
}
