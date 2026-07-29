import "./WindSpeed.sass";

interface WindProps {
  windDirection: number;
  windSpeed: number;
}

const getDirection = (index: number) => {
  if (index === 0) {
    return "N";
  }
  if (index > 0 && index < 90) {
    return "NE";
  }
  if (index === 90) {
    return "E";
  }
  if (index > 90 && index < 180) {
    return "SE";
  }
  if (index === 180) {
    return "S";
  }
  if (index > 180 && index < 270) {
    return "SW";
  }
  if (index === 270) {
    return "W";
  }
  if (index > 270 && index < 360) {
    return "NW";
  }
};

function WindSpeed({ windSpeed, windDirection }: WindProps) {
  return (
    <div className="windSpeed">
      <div className="wind">
        <svg
          width="25"
          height="25"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.049 29.535a5.881 5.881 0 0 1 5.875 5.876 5.88 5.88 0 0 1-5.875 5.875h-1.53v-3.058h1.53a2.824 2.824 0 0 0 2.817-2.817 2.823 2.823 0 0 0-2.817-2.817H4v-3.059h8.049zm26.075-7.064A5.882 5.882 0 0 1 44 28.347a5.882 5.882 0 0 1-5.876 5.875h-1.529v-3.058h1.53a2.824 2.824 0 0 0 2.816-2.817 2.823 2.823 0 0 0-2.817-2.816H4v-3.06h34.124zM21.827 6.716a5.88 5.88 0 0 1 5.875 5.875 5.88 5.88 0 0 1-5.875 5.876H4v-3.059h17.827a2.824 2.824 0 0 0 2.817-2.816 2.823 2.823 0 0 0-2.817-2.817h-1.529v-3.06h1.53z"
            fill="#ffff"
          />
        </svg>
        <p>wind</p>
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="direction"
        style={{
          rotate: `${windDirection + 135}deg`,
          transition: ".4s ease-in-out",
        }}
      >
        <path
          fill="#4E3624"
          fillRule="evenodd"
          d="M16 16v14h1.556L30 2 2 14.444V16z"
        />
      </svg>
      <p className="speed">
        {windSpeed.toFixed(0)} <span>km/h</span>
      </p>
      <p className="directionTxt">from {getDirection(windDirection)}</p>
    </div>
  );
}

export default WindSpeed;
