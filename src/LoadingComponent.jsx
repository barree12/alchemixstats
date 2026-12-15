import React, { Component } from 'react';

export default class LoadingComponent extends Component {
  render() {
    return <div>
      <br/>
      <div role="status" className="spinner-border" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }
}