import React, { Component } from 'react';
import imgFrontier from '../../logos/frontier.png';

export default class FrontierDescription extends Component {
  render() {
    return (
      <div className="protocol-description">
        <h3>
          <img src={ imgFrontier } alt="Frontier logo" className="image" /> Frontier Finance
        </h3>
        <div className="protocol-inner">
          Frontier Finance hosts liquidity pools on Ethereum and Base, including pools of yield-bearing tokens.
          <br/>Users provide liquidity to one of the Alchemix pools to earn swap fees, plus the yield of the tokens in the pool.
          <br/>
          <br/>
          <span>
            Website: <a target="_blank" rel="noreferrer" href="https://frontier.fi">https://frontier.fi</a>
          </span>
        </div>
      </div>);
  }
}
