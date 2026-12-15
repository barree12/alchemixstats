import React from 'react';
import { Chart } from 'react-chartjs-2';
import { calculateEmissionScheduleChart, createDateArray } from '../Functions';
import { saveAs } from 'file-saver'; 
import { DownloadButton } from '../Icons';
import { chartMuted, seriesFill, seriesLine } from './chartTheme';

function saveCanvas() {
       //save to png
       const canvasSave = document.getElementById('emissions');
       canvasSave.toBlob(function (blob) {
           saveAs(blob, "emissions.png")
       })
   }

function ChartEmissions(){
  
    return (
      <div className="chart-container-2">
        <DownloadButton onClick={() => {saveCanvas()}} />
        <Chart
          type='line'
          id='emissions'
          data={{
            labels: createDateArray(),
            datasets: [{
              label: 'Weekly Emissions',
              data: calculateEmissionScheduleChart().emissionArray,
              backgroundColor: seriesFill(0),
              borderColor: seriesLine(0),
              borderWidth: 2,
              fill: true,
              //cubicInterpolationMode: 'monotone',
              //borderJoinStyle: 'round',
              //pointBorderWidth: 0,
              pointRadius: 0,
              pointBorderColor: seriesLine(0),
              yAxisID: 'emissions',
            },
            {
              label: 'Total Supply',
              data: calculateEmissionScheduleChart().supplyArray,
              backgroundColor: seriesFill(1),
              borderColor: seriesLine(1),
              borderWidth: 2,
              pointRadius: 0,
              pointBorderColor: seriesLine(1),
              fill: true,
              yAxisID: 'supply',
            }]
          }}
            options={{
              hover: {
                mode: 'nearest',
                intersect: false,
              },
              plugins: {
                tooltip: {
                  enabled: true,
                  intersect: false,
                  mode: 'index',
                  cornerRadius: 8,
                  caretPadding: 5,
                  caretSize: 6,
                  position: 'nearest',
                  displayColors: false,
                },
                legend: {
                  display: true,
                  position: 'top',
                  labels: {
                    color: chartMuted(),
                    usePointStyle: true,
                    pointStyle: 'circle'
                  }
                }
              },
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                emissions: {
                  position: 'left',
                  type: 'linear',
                  grid: {
                    color: 'rgba(0, 0, 0, 0.0)',
                    tickMarkLength: 10,
                  }
                },
                supply: {
                  position: 'right',
                  type: 'linear',
                  grid: {
                    color: 'rgba(0, 0, 0, 0.0)',
                    tickMarkLength: 10,
                  }
                },
                x: {
                  axis: 'x',
                  grid: {
                    color: 'rgba(0, 0, 0, 0.0)',
                    tickMarkLength: 10,
                  },
                  ticks: {
                    maxTicksLimit: 10,
                    // Chart.js 4 would lay these dates almost flat; keep the angle they had.
                    minRotation: 50,
                  }
                }
              }
            }}

        />
      </div>
    )
}

export default ChartEmissions;