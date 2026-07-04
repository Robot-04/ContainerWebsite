import React, { Component } from "react";

import Loader from "./components/Loader/Loader";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import Efficiency from "./components/Efficiency/Efficiency";
import ShippingSection from "./components/ShippingSection";
import ShippingOptions from "./components/ShippingOptions/ShippingOptions";
import Metrics from "./components/Metrics/Metrics";
import Footer from "./components/Footer";

export class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      loading: true,
    };
  }

  finishLoading = () => {
    this.setState({
      loading: false,
    });
  };

  render() {
    return (
      <>
        {this.state.loading && (
          <Loader onComplete={this.finishLoading} />
        )}

        <Navbar />
        <Hero />
        <WhyChooseUs />
        <Efficiency />
        <ShippingSection />
        <ShippingOptions />
        <Metrics />
        <Footer />
      </>
    );
  }
}

export default App;