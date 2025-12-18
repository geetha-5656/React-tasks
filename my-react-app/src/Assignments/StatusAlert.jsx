import  React, { Component } from "react";


class StatusAlert extends Component {
  render() {
    const { status = 'info', message = 'No message provided' } = this.props;
    

    let backgroundColor = '';
    let color = '';
    let icon = '';

    switch(status) {
      case 'success':
        backgroundColor = '#d4edda';
        color = '#155724';
        icon = 'bi-check-circle-fill';
        break;
      case 'error':
        backgroundColor = '#f8d7da';
        color = '#721c24';
        icon = 'bi-x-circle-fill';
        break;
      case 'warning':
        backgroundColor = '#fff3cd';
        color = '#856404';
        icon = 'bi-exclamation-triangle-fill';
        break;
      case 'info':
        backgroundColor = '#d1ecf1';
        color = '#0c5460';
        icon = 'bi-info-circle-fill';
        break;
      default:
        backgroundColor = '#e2e3e5';
        color = '#383d41';
        icon = 'bi-question-circle-fill';
    }

    const alertStyle = {
      backgroundColor,
      color,
      padding: '0.75rem 1rem',
      border: `1px solid ${backgroundColor}`,
      borderRadius: '0.375rem',
      display: 'flex',
      alignItems: 'center'
    };

    return (
      <div style={alertStyle} role="alert">
        <i className={`bi ${icon} me-2`}></i>
        <div>
          <strong>{status.toUpperCase()}:</strong> {message}
        </div>
      </div>
    );
  }
}




export default StatusAlert;