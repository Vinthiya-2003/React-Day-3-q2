import React, { Component } from 'react';

class Timer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentTime: new Date().toLocaleTimeString() // Initial time
    };
  }

  componentDidMount() {
    // Update the time every second
    this.intervalID = setInterval(() => {
      this.setState({
        currentTime: new Date().toLocaleTimeString()
      });
    }, 1000);
  }

  componentWillUnmount() {
    // Clear the interval when the component is removed
    clearInterval(this.intervalID);
  }

  render() {
    const style = {
      textAlign: 'center',
      fontSize: '2rem',
      padding: '20px',
      border: '2px solid black',
      borderRadius: '10px',
      width: '250px',
      margin: '20px auto',
      backgroundColor: '#f5f5f5'
    };

    return (
      <div style={style}>
        <h2>Current Time</h2>
        <p>{this.state.currentTime}</p>
      </div>
    );
  }
}

export default Timer;
