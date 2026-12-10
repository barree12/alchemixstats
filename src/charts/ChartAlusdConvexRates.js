import React from 'react';
import { Chart } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { chartMuted, seriesLine } from './chartTheme';

export default class ChartAlEthConvexRates extends React.Component {

  render(){  
 
  return (
      <div className="chart-container-3">
        <Chart 
          type='line'
          data={{
            labels: this.props.convexRates.date,
            datasets: [{
              label: 'alUSD-frxUSD',
              data: this.props.convexRates.alUsdFrxUsd,
              backgroundColor: seriesLine(0),
              borderColor: seriesLine(0),
              borderWidth: 2,
              pointRadius: 0,
              pointBorderColor: seriesLine(0),
              fill: false,
            },
            {
              label: 'alUSD-sDola',
              data: this.props.convexRates.alUsdSdola,
              backgroundColor: seriesLine(1),
              borderColor: seriesLine(1),
              borderWidth: 2,
              pointRadius: 0,
              pointBorderColor: seriesLine(1),
              fill: false,
            },
            {
              label: 'alUSD-USDC',
              data: this.props.convexRates.alUsdUsdc,
              backgroundColor: seriesLine(2),
              borderColor: seriesLine(2),
              borderWidth: 2,
              pointRadius: 0,
              pointBorderColor: seriesLine(2),
              fill: false,
            }]
          }}
            options={{
              hover: {
                mode: 'index',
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

                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += Math.round(context.parsed.y*10000)/10000 + "%";
                        }
                        return label;
                    }
                }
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
                xAxes: {
                    grid: {
                      color: 'rgba(0, 0, 0, 0.0)',
                      tickMarkLength: 10,
                    },
                    ticks: {
                      maxTicksLimit: 10,
                    },
                  },
                yAxes: {
                    grid: {
                      color: 'rgba(0, 0, 0, 0.0)',
                      tickMarkLength: 10,
                    },
                    beginAtZero: true,
                    stacked: false
                  }
              }
            }}
        />
      </div>
    );
  }
}