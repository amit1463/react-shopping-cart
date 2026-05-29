import React, { Component } from "react";
import Modal from "react-modal";
import Zoom from "react-reveal/Zoom";

export default class Pricing extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showCedarDynos: false,
    };
  }
  openCedarDynos = () => {
    this.setState({ showCedarDynos: true });
  };
  closeCedarDynos = () => {
    this.setState({ showCedarDynos: false });
  };
  render() {
    const { showCedarDynos } = this.state;
    return (
      <div className="pricing">
        <h2>Pricing</h2>
        <p>
          Choose the plan that fits your team. For full plan details, see the{" "}
          <a
            href="https://github.com/amit1463/react-shopping-cart"
            target="_blank"
            rel="noopener noreferrer"
            className="docs-and-specs"
          >
            Docs and specs
          </a>
          .
        </p>
        <div className="pricing-actions">
          <button
            className="button primary"
            onClick={this.openCedarDynos}
          >
            Show Cedar Dynos
          </button>
        </div>

        {showCedarDynos && (
          <Modal isOpen={true} onRequestClose={this.closeCedarDynos}>
            <Zoom>
              <button
                className="close-modal"
                onClick={this.closeCedarDynos}
              >
                x
              </button>
              <div className="cedar-dynos">
                <h3>Cedar Dynos</h3>
                <p>
                  Cedar dynos are lightweight Linux containers that run a
                  single user-specified command. They make up the
                  foundation of the Cedar runtime and host the processes
                  defined in your application's Procfile.
                </p>
                <ul>
                  <li>
                    <strong>Web dynos</strong> &mdash; receive HTTP traffic
                    from the routing layer.
                  </li>
                  <li>
                    <strong>Worker dynos</strong> &mdash; run background
                    jobs and queue processing.
                  </li>
                  <li>
                    <strong>One-off dynos</strong> &mdash; temporary dynos
                    for administrative tasks and one-off scripts.
                  </li>
                </ul>
              </div>
            </Zoom>
          </Modal>
        )}
      </div>
    );
  }
}
