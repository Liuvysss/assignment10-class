import { Component } from "react";

class ProgressBar extends Component {
  componentDidMount() {
    console.log("ProgressBar mounted");
  }

  componentDidUpdate(prevProps) {
    if (prevProps.current !== this.props.current) {
      console.log("Progress updated:", this.props.current);
    }
  }

  render() {
    const { current, total } = this.props;

    if (!total) return null;

    const percent = Math.round((current / total) * 100);

    return (
      <div
        className="progress-wrapper"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label="Survey progress"
      >
        <div className="progress-meta">
          <span>Step {current} of {total}</span>
          <span>{percent}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  }
}

export default ProgressBar;