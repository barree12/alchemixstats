import React, { Component } from 'react';
import imgAero from '../../logos/aero_protocol.svg';

export default class AeroDescription extends Component {
  render() {
    return (
      <div className="protocol-description">
        <h3>
          <img src={ imgAero } alt="Aero logo" className="image" /> Aero
        </h3>
        <div className="protocol-inner">
          Aero is the cross-chain exchange that brought Aerodrome and Velodrome together, on Base, Optimism and other chains.
          <br/>Users need to provide liquidity to one of the alAsset liquidity pools and stake it to start earning AERO rewards.
          <br/>
          <br/>
          <span>
            Website: <a target="_blank" rel="noreferrer" href="https://aero.xyz">https://aero.xyz</a>
          </span>
        </div>
      </div>);
  }
}
