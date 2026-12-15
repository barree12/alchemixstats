import React, { Component } from 'react';
import Web3 from 'web3';
import { readContract } from '../readContract';
import imgAero from '../logos/aero_protocol.svg';
import imgBase from '../logos/base.svg';
import imgOp from '../logos/op.png';
import imgAlusd from '../logos/alusd.svg';
import imgAlusdb from '../logos/alusdb.svg';
import imgAleth from '../logos/aleth_blue.svg';

// Aero's pool reader contract (LpSugar), one per chain. byAddress returns a
// pool's reserves, how much of them is staked and its AERO emissions per second.
const chains = {
  base: { id: 8453, logo: imgBase, name: 'Base', rpc: 'https://mainnet.base.org', sugar: '0xb2A7bDB79FbE254DdAeB151c9ff7649bddad48E5' },
  optimism: { id: 10, logo: imgOp, name: 'Optimism', rpc: 'https://mainnet.optimism.io', sugar: '0x25eC650f0b213300D9576923f1cd2C06428D322E' },
};

// The basic (non-concentrated) Aero pools the main Alchemix app lists.
// ethPriced marks which of token0/token1 are worth one ETH; the others are
// stablecoins counted at $1.
const pools = [
  { name: 'alUSDb-USDC', chain: 'base', address: '0xA5e16dC9A5cae37563116D9407D8C73927675674', decimals: [6, 18], ethPriced: [false, false], logo: imgAlusdb, alt: 'alUSDb logo' },
  { name: 'alUSD-USDC', chain: 'optimism', address: '0x891622f02575A3Ec011ffcB415ea37eBb956A7E5', decimals: [6, 18], ethPriced: [false, false], logo: imgAlusd, alt: 'alUSD logo' },
  { name: 'alETH-WETH', chain: 'optimism', address: '0x98BeB54c7F46514C9045D9d2B9221F52611dDfED', decimals: [18, 18], ethPriced: [true, true], logo: imgAleth, alt: 'alETH logo' },
];

const lpFields = 'address lp; string symbol; uint8 decimals; uint256 liquidity; int24 poolType; int24 tick; uint160 sqrtRatio; address token0; uint256 reserve0; uint256 staked0; address token1; uint256 reserve1; uint256 staked1; address gauge; uint256 gaugeLiquidity; bool gaugeAlive; address rewardsManager; address factory; uint256 emissions; address emissionsToken; uint128 emissionsCap; uint256 poolFee; uint256 unstakedFee; uint256 token0Fees; uint256 token1Fees; uint48 createdAt; address nfpm; uint48 windowStart; uint48 windowEnd; int24 windowOpenTick; int24 windowCloseTick; uint256 windowSwapCount; uint256 windowVolume0; uint256 windowVolume1; uint256 windowFee0; uint256 windowFee1; uint256 windowMevVolume0; uint256 windowMevVolume1; uint256 windowMevFee0; uint256 windowMevFee1'
  .split('; ').map(field => { const [type, name] = field.split(' '); return { type, name }; });

const sugarAbi = [{
  type: 'function', name: 'byAddress', stateMutability: 'view',
  inputs: [{ type: 'address', name: '_address' }, { type: 'uint48', name: '_window' }],
  outputs: [{ type: 'tuple', name: '_lp', components: lpFields }],
}];

const secondsInAYear = 31536000;

export default class EarnAero extends Component {

  constructor(props) {
    super(props);
    this.state = { aprLoading: true, aprs: {} };
    this.sugar = {};
    for (const key of Object.keys(chains)) {
      this.sugar[key] = readContract(new Web3(chains[key].rpc), sugarAbi, chains[key].sugar);
    }
  }

  componentDidMount(){
    this.getData();
  }

  // AERO paid to the pool's stakers over a year, against the value they staked.
  calculateApr(pool, lp, prices){
    const value = (amount, i) => amount / Math.pow(10, pool.decimals[i]) * (pool.ethPriced[i] ? prices.eth : 1);
    const staked = value(lp.staked0, 0) + value(lp.staked1, 1);
    if(!lp.gaugeAlive || !(staked > 0)) return 0;
    return lp.emissions / Math.pow(10, 18) * secondsInAYear * prices.aero / staked * 100;
  }

  getData() {
    Promise.all([
      fetch("https://coins.llama.fi/prices/current/coingecko:ethereum,coingecko:aerodrome-finance?searchWidth=4h").then(res => res.json()),
      // A pool that fails to load keeps the others on screen.
      ...pools.map(pool => this.sugar[pool.chain].methods.byAddress(pool.address, 0).call().catch(() => null))
    ])
    .then(([priceResult, ...lps]) => {
      const prices = {
        eth: priceResult.coins["coingecko:ethereum"].price,
        aero: priceResult.coins["coingecko:aerodrome-finance"].price
      };
      const aprs = {};
      pools.forEach((pool, i) => {
        if(lps[i]) aprs[pool.address] = this.calculateApr(pool, lps[i], prices);
      });
      this.setState({ aprLoading: false, aprs: aprs });
    })
    .catch(function(err) {
      console.log(err.message);
    });
  }

  render() {
    return (
      <div>
        <div className="earn-yield-protocol-name">
          <img src={ imgAero } alt="Aero logo" className="image" /> Aero
        </div>

        {pools.map(pool => {
          const chain = chains[pool.chain];
          const apr = this.state.aprs[pool.address];
          return (
            <div className="earn-yield-row" key={pool.address}>
              <div className="earn-yield-strat">
                {pool.name}
              </div>
              <div className="earn-yield-chain">
                <img src={ chain.logo } alt={chain.name + " logo"} className="image" />
              </div>
              <div className="earn-yield-alasset">
                <img src={ pool.logo } alt={pool.alt} className="image" />
              </div>
              <div className="earn-yield-reward">
                <img src={ imgAero } alt="Aero logo" className="image" />
              </div>
              <div className="earn-yield-yield">
                {this.state.aprLoading ? "0%" : apr === undefined ? "-" : Math.round(apr*100)/100 + "%"}
              </div>
              <div className="earn-yield-link">
                <a href={"https://app.aero.xyz/deposit/" + chain.id + "-" + pool.address} target="_blank" rel="noreferrer">Deposit</a>
              </div>
            </div>
          );
        })}
      </div>);
  }
}
