import React, { Component } from 'react';
import imgCvxPng from '../logos/cvx.png';
import imgEthPng from '../logos/eth.png';
import imgAlusdSvg from '../logos/alusd.svg';
import imgCrvPng from '../logos/crv.png';
import imgAlethBlueSvg from '../logos/aleth_blue.svg';
import imgAlcxLogoPng from '../logos/alcx_logo.png';

export default class EarnConvex extends Component {

  constructor(props) {
    super(props);

    this.state = {
      aprLoading: true,
      aprDola: 0,
      aprFrax: 0,
      aprAlEth: 0,
      aprFrxEth: 0,
      aprPxEth: 0,
      aprAlcxFbp: 0
    }
  }

  componentDidMount(){
    this.getData();
  }
    
  parseResult(result){
    // The feed keys pools by chain and pool address (it used to key them by
    // Curve factory id).
    const apr = (poolAddress) => {
      const pool = result.apys["ethereum-" + poolAddress];
      return pool ? pool.baseApy + pool.crvApy : 0;
    };
    let aprDola = apr("0x460638e6f7605b866736e38045c0de8294d7d87f");
    let aprAlEth = apr("0x8efd02a0a40545f32dba5d664cbbc1570d3fedf6");
    let aprFrax = apr("0xb30da2376f63de30b42dc055c93fa474f31330a5");
    let aprFrxEth = apr("0xb657b895b265c38c53fff00166cf7f6a3c70587d");
    let aprPxEth = apr("0x30bf3e17cad0baf1d6b64079ec219808d2708feb");
    let aprAlcxFbp = apr("0x4149d1038575ce235e03e03b39487a80fd709d31");
    this.setState({ aprLoading: false, 
      aprDola: aprDola, 
      aprAlEth: aprAlEth, 
      aprFrax: aprFrax,
      aprFrxEth: aprFrxEth,
      aprPxEth: aprPxEth,
      aprAlcxFbp: aprAlcxFbp
    });
  }

  getData() {

    fetch("https://www.convexfinance.com/api/curve-apys")
      .then(res => res.json())
      .then(
        (result) => {
          this.parseResult(result)
          //console.log(result)
        },
        (error) => {
          console.log(error)
        }
      )
    }

  render() {
    return (
      <div>
        <div className="earn-yield-protocol-name">
            <img src={ imgCvxPng } alt="Convex logo" className="image" /> Convex
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alUSD-sDOLA
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlusdSvg } alt="alUSD logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprDola*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/dex/#/ethereum/pools/factory-stable-ng-320/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alUSD-FRAXBP
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlusdSvg } alt="alUSD logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprFrax*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-v2-147/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>
          
          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alETH-WETH
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlethBlueSvg } alt="alETH logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprAlEth*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-stable-ng-36/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alETH-frxETH
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlethBlueSvg } alt="alETH logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprFrxEth*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-v2-253/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alETH-pxETH
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlethBlueSvg } alt="alETH logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprPxEth*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/dex/#/ethereum/pools/factory-stable-ng-268/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              ALCX-FRAXBP
            </div>
            <div className="earn-yield-chain">
              <img src={ imgEthPng } alt="ETH logo" className="image" />
            </div>
            
            <div className="earn-yield-alasset">
              <img src={ imgAlcxLogoPng } alt="ALCX logo" className="image" />
            </div>
            <div className="earn-yield-reward">
              <img src={ imgCrvPng } alt="Curve logo" className="image" />
              <img src={ imgCvxPng } alt="Convex logo" className="image" />
            </div>
            <div className="earn-yield-yield">
              {this.state.aprLoading ? "0" : Math.round(this.state.aprAlcxFbp*100)/100}%
            </div>
            <div className="earn-yield-link">
              <a href="https://curve.fi/#/ethereum/pools/factory-crypto-96/deposit" target="_blank" rel="noreferrer">Deposit</a>
            </div>
          </div>
      </div>);
  }
}