import { ChartData } from "../../models/ChartData";
import ChartBar from "./ChartBar";
import './Chart.css';

interface ChartProps {
  dataPoints: ChartData[];
}

const Chart = (props: ChartProps) => {
  
    const dataPointsvalues = props.dataPoints.map(dataPoint => dataPoint.value)
    const totalMaximum = Math.max(...dataPointsvalues);
  
    return (
    <div className="chart">
      {props.dataPoints.map((dataPoint: any) => (
        <ChartBar
          key={dataPoint.label}
          value={dataPoint.value}
          maxValue={totalMaximum}
          label={dataPoint.label}
        />
      ))}
    </div>
  );
};

export default Chart;
