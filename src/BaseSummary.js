import React from 'react';

export default class BaseSummary extends React.Component {

    render(){
        return (
          <>
            <div className="summary">
                <div className="small-table">
                    <h3>Base Deposits</h3>
                            <div className="small-table-inner-2">
                            <span className="small-table-row"></span><span className="table-text-bold">TVL</span>
                            <span className="small-table-row"><img src={ require('./logos/usdc.png').default } alt="USDC logo" className="image" />USDC</span><span className="important-2">${this.props.alchemistStats.usdBaseMyt[this.props.alchemistStats.usdBaseMyt.length-1]}M</span>
                            </div>
                </div>
            </div>
          </>
        );
    }
}