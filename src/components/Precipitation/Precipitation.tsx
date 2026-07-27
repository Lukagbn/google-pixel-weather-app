import React from "react";
import "./Precipitation.sass";

interface Precipitation {
  precipitation: number;
}

function Precipitation({ precipitation }: Precipitation) {
  return (
    <div className="precipitation">
      <p>Precepiration</p>
      <p className="precipitationNumber">
        {precipitation}
        <span>mm</span>
      </p>
      <p className="description">
        {precipitation === 0
          ? "no precipitation expected"
          : "total rain for the day"}
      </p>
    </div>
  );
}

export default Precipitation;
