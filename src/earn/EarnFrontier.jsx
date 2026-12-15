import React, { Component } from 'react';
import imgFrontier from '../logos/frontier.png';
import imgBase from '../logos/base.svg';
import imgEth from '../logos/eth.png';
import imgAlusdb from '../logos/alusdb.svg';
import imgAleth from '../logos/aleth_blue.svg';
import imgAlcx from '../logos/alcx_logo.png';

const frontierApi = "https://api.frontier.fi/graphql";

const poolQuery = `
  query Pool($id: String!, $chain: GqlChain!) {
    poolGetPool(id: $id, chain: $chain) {
      dynamicData {
        aprItems {
          apr
        }
      }
    }
  }
`;

const chains = {
  ethereum: { apiName: 'MAINNET', logo: imgEth, name: 'ETH' },
  base: { apiName: 'BASE', logo: imgBase, name: 'Base' },
};

// The Frontier pools the main Alchemix app lists.
const pools = [
  { name: 'ALCX-WETH', chain: 'ethereum', address: '0x16b14c92bc1926d64a5ded68528a5135e4c00d23', logo: imgAlcx, alt: 'ALCX logo' },
  { name: 'alETH-wstETH', chain: 'ethereum', address: '0x7c459fd051cb6506288a59b939f61709185be62a', logo: imgAleth, alt: 'alETH logo' },
  { name: 'alUSDb-USDC', chain: 'base', address: '0xabc9b3344ca6f000e106fe5fa3abe63ace6c995f', logo: imgAlusdb, alt: 'alUSDb logo' },
];

export default class EarnFrontier extends Component {

  constructor(props) {
    super(props);
    this.state = { aprLoading: true, aprs: {} };
  }

  componentDidMount(){
    this.getData();
  }

  // Frontier reports each source of yield (swap fees, yield-bearing tokens)
  // as a fraction; the pool's APR is their sum.
  getPoolApr(pool) {
    return fetch(frontierApi, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: poolQuery, variables: { id: pool.address, chain: chains[pool.chain].apiName } })
    })
    .then(res => res.json())
    .then(result => result.data.poolGetPool.dynamicData.aprItems.reduce((sum, item) => sum + item.apr, 0) * 100)
    // A pool that fails to load keeps the others on screen.
    .catch(() => undefined);
  }

  getData() {
    Promise.all(pools.map(pool => this.getPoolApr(pool)))
    .then(results => {
      const aprs = {};
      pools.forEach((pool, i) => { aprs[pool.address] = results[i]; });
      this.setState({ aprLoading: false, aprs: aprs });
    });
  }

  render() {
    return (
      <div>
        <div className="earn-yield-protocol-name">
          <img src={ imgFrontier } alt="Frontier logo" className="image" /> Frontier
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
                Fees
              </div>
              <div className="earn-yield-yield">
                {this.state.aprLoading ? "0%" : apr === undefined ? "-" : Math.round(apr*100)/100 + "%"}
              </div>
              <div className="earn-yield-link">
                <a href={"https://app.frontier.fi/pools/" + pool.chain + "/v3/" + pool.address + "/add-liquidity"} target="_blank" rel="noreferrer">Deposit</a>
              </div>
            </div>
          );
        })}
      </div>);
  }
}
