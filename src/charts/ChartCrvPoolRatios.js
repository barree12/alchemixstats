import React from 'react';
import { Chart } from 'react-chartjs-2';
import { saveAs } from 'file-saver'; 
import { DownloadButton } from '../Icons';
import { chartMuted, seriesBar, seriesLine } from './chartTheme';

export default class ChartCrvPoolRatios extends React.Component {

  saveCanvas() {
       //save to png
       const canvasSave = document.getElementById('poolRatios');
       canvasSave.toBlob(function (blob) {
           saveAs(blob, "pool_ratios.png")
       })
   }


  render(){  
  let alEthFrxEthRatio = this.props.debankData.alEthFrxEthInElixir / this.props.alEthFrxEthTotalValue;
  let alUsdFrxUsdCrvRatio = this.props.debankData.alUsdFrxUsdInElixir / this.props.alAssetCrvSupply.alUsdFrxUsd;
  let alUsdSdolaRatio = this.props.debankData.alUsdSdolaInElixir / this.props.alAssetCrvSupply.alUsdSdola;

  const helperPointer = this;

  return (
      <div className="chart-container-3">
        <DownloadButton onClick={() => {this.saveCanvas()}} />
        <Chart
          type='bar'
          id='poolRatios'
          data={{
            labels: ["alUSD-frxUSD", "alETH-frxETH", "alUSD-sDOLA"],
            datasets: [{
              label: 'Owned',
              data: [
                Math.round(alUsdFrxUsdCrvRatio*10000)/100,
                Math.round(alEthFrxEthRatio*10000)/100,
                Math.round(alUsdSdolaRatio*10000)/100,
              ],
              backgroundColor: seriesBar(0),
              borderColor: seriesBar(0),
              borderWidth: 0,
              pointRadius: 0,
              pointBorderColor: seriesLine(0),
              fill: true,
            },
            {
              label: 'External',
              data: [
                Math.round((1-alUsdFrxUsdCrvRatio)*10000)/100,
                Math.round((1-alEthFrxEthRatio)*10000)/100,
                Math.round((1-alUsdSdolaRatio)*10000)/100,
              ],
              backgroundColor: seriesBar(1),
              borderColor: seriesBar(1),
              borderWidth: 0,
              pointRadius: 0,
              pointBorderColor: seriesLine(1),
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
                  callbacks: {
                    label: function(context) {
                        let label = context.dataset.label || '';
                        if (context.parsed.y !== null) {
                            label += ': ' + context.parsed.y + '% - $';
                            label +=
                            ((context.dataset.label === 'Owned' && context.label === 'alUSD-frxUSD') ? (Math.round(helperPointer.props.debankData.alUsdFrxUsdInElixir/10000)/100 + "M") : "") +
                            ((context.dataset.label === 'External' && context.label === 'alUSD-frxUSD') ? (Math.round((helperPointer.props.alAssetCrvSupply.alUsdFrxUsd - helperPointer.props.debankData.alUsdFrxUsdInElixir)/10000)/100 + "M") : "") +
                            ((context.dataset.label === 'Owned' && context.label === "alETH-frxETH") ? (Math.round(helperPointer.props.debankData.alEthFrxEthInElixir/10000)/100 + "M") : "") +
                            ((context.dataset.label === 'External' && context.label === "alETH-frxETH") ? (Math.round((helperPointer.props.alEthFrxEthTotalValue - helperPointer.props.debankData.alEthFrxEthInElixir)/10000)/100 + "M") : "") +
                            ((context.dataset.label === 'Owned' && context.label === "alUSD-sDOLA") ? (Math.round(helperPointer.props.debankData.alUsdSdolaInElixir/10000)/100 + "M") : "") +
                            ((context.dataset.label === 'External' && context.label === "alUSD-sDOLA") ? (Math.round((helperPointer.props.alAssetCrvSupply.alUsdSdola - helperPointer.props.debankData.alUsdSdolaInElixir)/10000)/100 + "M") : "")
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