import React, { Component } from 'react';
import imgElementRoundPng from '../logos/element_round.png';
import imgEthPng from '../logos/eth.png';
import imgAlusdSvg from '../logos/alusd.svg';
import imgCrvPng from '../logos/crv.png';
import imgCvxPng from '../logos/cvx.png';

export default class EarnElement extends Component {
  render() {
    return (
      <div>
        <div className="earn-yield-protocol-name">
          <img src={ imgElementRoundPng } alt="Element Finance logo" className="image" /> Element Finance
          </div>

          <div className="earn-yield-row">
            
            <div className="earn-yield-strat">
              alUSD3Crv fixed term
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
              -
            </div>
            <div className="earn-yield-link">
              <a href="https://app.element.fi/fixedrates" target="_blank" rel="noreferrer">Buy</a>
            </div>
          </div>
      </div>);
  }
}