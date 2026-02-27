import Papa from 'papaparse';
import maturityDataRaw from '../../data/Texas_Synthetic_Maturity_Dataset.csv?raw';
import sensorDataRaw from '../../data/sample_sensor_temperature_history-1.csv?raw';

export interface MaturityRecord {
  district: string;
  county: string;
  month: string;
  year: number;
  openingType: string;
  wcm: number;
  scmPercent: number;
  cementType: string;
  maturityAtOpening: number;
  estimatedHoursToOpening: number;
}

export interface SensorRecord {
  timestamp: string;
  temperatureC: number;
}

export const getMaturityData = (): MaturityRecord[] => {
  const parsed = Papa.parse(maturityDataRaw, {
    header: true,
    skipEmptyLines: true,
  });

  return parsed.data.map((row: any) => ({
    district: row['TxDOT District'],
    county: row['County'],
    month: row['Month'],
    year: parseInt(row['Year'], 10),
    openingType: row['Opening Type'],
    wcm: parseFloat(row['W/CM']),
    scmPercent: parseFloat(row['% SCM']),
    cementType: row['Cement Type'],
    maturityAtOpening: parseFloat(row['Maturity at Opening (°C-Hrs)']),
    estimatedHoursToOpening: parseFloat(row['Estimated Hours to Opening']),
  }));
};

export const getSensorData = (): SensorRecord[] => {
  const parsed = Papa.parse(sensorDataRaw, {
    header: true,
    skipEmptyLines: true,
  });

  return parsed.data.map((row: any) => ({
    timestamp: row['timestamp'],
    temperatureC: parseFloat(row['temperature_C']),
  }));
};

export const calculateMaturityHistory = (sensorData: SensorRecord[]) => {
  let currentMaturity = 0;
  const history = [];

  for (let i = 0; i < sensorData.length; i++) {
    const current = sensorData[i];
    
    if (i === 0) {
      history.push({
        ...current,
        maturity: 0,
        elapsedHours: 0,
      });
      continue;
    }

    const prev = sensorData[i - 1];
    const t1 = new Date(prev.timestamp).getTime();
    const t2 = new Date(current.timestamp).getTime();
    const deltaHours = (t2 - t1) / (1000 * 60 * 60);
    
    const avgTemp = (prev.temperatureC + current.temperatureC) / 2;
    const maturityIncrement = Math.max(0, avgTemp) * deltaHours;
    
    currentMaturity += maturityIncrement;
    
    const elapsedHours = (t2 - new Date(sensorData[0].timestamp).getTime()) / (1000 * 60 * 60);

    history.push({
      ...current,
      maturity: currentMaturity,
      elapsedHours,
    });
  }

  return history;
};

export const getTargetMaturities = (records: MaturityRecord[], filters: { district?: string, openingType?: string }) => {
  let filtered = records;
  
  if (filters.district) {
    filtered = filtered.filter(r => r.district === filters.district);
  }
  
  if (filters.openingType) {
    filtered = filtered.filter(r => r.openingType === filters.openingType);
  }
  
  // If too few records, fallback to just openingType
  if (filtered.length < 5 && filters.openingType) {
    filtered = records.filter(r => r.openingType === filters.openingType);
  }
  
  // If still too few, use all
  if (filtered.length < 5) {
    filtered = records;
  }

  const maturities = filtered.map(r => r.maturityAtOpening).sort((a, b) => a - b);
  
  const p50Index = Math.floor(maturities.length * 0.5);
  const p90Index = Math.floor(maturities.length * 0.9);
  
  return {
    p50: maturities[p50Index] || 0,
    p90: maturities[p90Index] || 0,
    count: maturities.length
  };
};
