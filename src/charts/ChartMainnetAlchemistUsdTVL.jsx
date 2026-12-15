import React from 'react';
import { Chart } from 'react-chartjs-2';
import { saveAs } from 'file-saver'; 
import { DownloadButton } from '../Icons';
import { chartMuted, seriesFill, seriesLine } from './chartTheme';

export default class ChartMainnetAlchemistUsdTVL extends React.Component {

  saveCanvas() {
       //save to png
       const canvasSave = document.getElementById('mainnetUsdAlchemistTvl');
       canvasSave.toBlob(function (blob) {
           saveAs(blob, "mainnet_alchemist_usd_tvl.png")
       })
   }

  render(){  

  return (
      <div className="chart-container-3">
        <DownloadButton onClick={() => {this.saveCanvas()}} />
        <Chart
          type='line'
          id='mainnetUsdAlchemistTvl'
          data={{
            labels: this.props.alchemistStats.date,
            datasets: [{
              label: 'MYT Deposits',
              data: this.props.alchemistStats.usdMainnetMyt,
              backgroundColor: seriesFill(0),
              borderColor: seriesLine(0),
              borderWidth: 2,
              pointRadius: 0,
              pointBorderColor: seriesLine(0),
              fill: true,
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
                  callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (context.parsed.y !== null) {
                          label += ': $' + context.parsed.y + 'M';
                        }
                        return label;
                    }
                  },
                },
                legend: {
                  display: true,
                  position: 'top',
                  labels: {
                    color: chartMuted(),
                    usePointStyle: true,
                    pointStyle: 'circle'
                  }
                },
              },
              responsive: true,
              maintainAspectRatio: false,
              
              scales: {
                x: {
                    grid: {
                      color: 'rgba(0, 0, 0, 0.0)',
                      tickMarkLength: 10,
                    },
                    ticks: {
                      maxTicksLimit: 10,
                      // Chart.js 4 would lay these dates almost flat; keep the angle they had.
                      minRotation: 50,
                    },
                  },
                y: {
                    grid: {
                      color: 'rgba(0, 0, 0, 0.0)',
                      tickMarkLength: 10,
                    },
                    beginAtZero: true,
                    stacked: true
                  }
              }
            }}
        />
      </div>
    );
  }
}