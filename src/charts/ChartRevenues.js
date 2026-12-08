import React from 'react';
import { Chart } from 'react-chartjs-2';
import { chartMuted, seriesBar, seriesLine } from './chartTheme';

export default class ChartRevenues extends React.Component {

  render(){  
  let today = new Date()  
  let currentMonth = new Date(today.getFullYear(), today.getMonth(), 5);
  let monthlength = 1000 * 60 * 60 * 24 * 30;
  let monthArray = [];
  for(let i=0;i<12;i++){
    let tempDate = new Date(currentMonth.getTime() - monthlength*i); 
    monthArray[i] = tempDate.getFullYear() + "/" + (tempDate.getMonth()+1);
  }
  monthArray.reverse();
  let inverseTreasury = this.props.revenue.treasury.slice(0,12);
  inverseTreasury.reverse();
  let inverseElixir = this.props.revenue.elixir.slice(0,12);
  inverseElixir.reverse();
  let inverseHarvests = this.props.revenue.harvest.slice(0,12);
  inverseHarvests.reverse();

  return (
      <div className="chart-container-3">
        <Chart 
          type='bar'
          data={{
            labels: monthArray,
            datasets: [{
              label: 'MYT fees',
              data: inverseHarvests,
              backgroundColor: seriesBar(0),
              borderColor: seriesBar(0),
              borderWidth: 0,
              pointRadius: 0,
              pointBorderColor: seriesLine(0),
              fill: true,
            },
            {
              label: 'Treasury',
              data: inverseTreasury,
              backgroundColor: seriesBar(1),
              borderColor: seriesBar(1),
              borderWidth: 0,
              pointRadius: 0,
              pointBorderColor: seriesLine(1),
              fill: true,
            },
            {
              label: 'Elixirs',
              data: inverseElixir,
              backgroundColor: seriesBar(2),
              borderColor: seriesBar(2),
              borderWidth: 0,
              pointRadius: 0,
              pointBorderColor: seriesLine(2),
              fill: true,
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
                xAxes: {
                    grid: {
                      color: 'rgba(0, 0, 0, 0.0)',
                      tickMarkLength: 10,
                    },
                    ticks: {
                      maxTicksLimit: 10,
                    },
                    stacked: true
                  },
                yAxes: {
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