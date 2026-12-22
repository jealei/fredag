import { useState, useEffect, Fragment } from "react";
import "./App.css";
import Confetti from "react-confetti";
import shop from "./assets/shop.png";

const FRIDAY = 5;
const WEEKEND_START_HOUR = 16;

const calculateTimeRemaining = () => {
  const now = new Date();
  const daysUntilFriday = (FRIDAY - now.getDay() + 7) % 7;
  const weekendStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + daysUntilFriday,
    WEEKEND_START_HOUR,
  );
  // Round up, so that the countdown reaches 0 exactly when the weekend starts.
  const totalSeconds = Math.ceil((weekendStart - now) / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor(totalSeconds / 3600) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
  };
};

const determineIsWeekend = () => {
  const currentDate = Date.now();
  const currentDay = new Date(currentDate).getDay();
  const currentHour = new Date(currentDate).getHours();
  const currentMinute = new Date(currentDate).getMinutes();

  return (
    (currentDay === FRIDAY && currentHour >= WEEKEND_START_HOUR) || // Friday after 4 PM
    currentDay === 6 || // Saturday
    (currentDay === 0 && currentHour < 23) || // Sunday before 11:59 PM
    (currentDay === 0 && currentHour === 23 && currentMinute <= 59)
  );
};

const getCurrentYear = () => new Date().getFullYear();

function App() {
  const [currentYear, setCurrentYear] = useState(getCurrentYear);
  const [isWeekend, setIsWeekend] = useState(determineIsWeekend);
  const [timeRemaining, setTimeRemaining] = useState(calculateTimeRemaining);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining());
      setIsWeekend(determineIsWeekend());
      setCurrentYear(getCurrentYear());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <Fragment>
      <div className="container">
        <h1 className="title">Er det helg?</h1>
        {isWeekend ? (
          <Fragment>
            <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} />
            <p className="yes">Ja!</p>
          </Fragment>
        ) : (
          <p className="no">Nei</p>
        )}
        {!isWeekend && (
          <div className="countdown">
            <p className="countdown-text">Det er helg om:</p>
            <div className="countdown-time">
              <div className="countdown-row">
                <p className="countdown-value">{timeRemaining.days}</p>
                <p className="countdown-label">dager</p>
              </div>
              <div className="countdown-row">
                <p className="countdown-value">{timeRemaining.hours}</p>
                <p className="countdown-label">timer</p>
              </div>
              <div className="countdown-row">
                <p className="countdown-value">{timeRemaining.minutes}</p>
                <p className="countdown-label">minutter</p>
              </div>
              <div className="countdown-row countdown-seconds">
                <p className="countdown-value">{timeRemaining.seconds}</p>
                <p className="countdown-label">sekunder</p>
              </div>
            </div>
          </div>
        )}
        {isWeekend ? (
          <p className="ad">Og du kan starte helgen med å høre på Ramona&apos;s Tea Party sitt nye album!</p>
        ) : (
          <p className="ad">I mellomtiden kan du høre på Ramona&apos;s Tea Party sitt nye album mens du venter!</p>
        )}

        <iframe
          style={{ borderRadius: "12px" }}
          title="Spotify-spiller med albumet til Ramona&apos;s Tea Party"
          src="https://open.spotify.com/embed/album/6TWbgRVDExw1SVhKuRfBFy?utm_source=generator"
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
        <p className="ad">Eller sjekke ut en av våre videoer fra Bloc Sessions!</p>

        <div className="video-container">
          <iframe
            width="448"
            height="252"
            src="https://www.youtube.com/embed/mZhrRlYIM_U"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>

        {isWeekend ? (
          <p className="ad">
            Start helgen med stil kjøp{" "}
            <a href="https://merch.ramonasteaparty.com/" target="_blank" rel="noreferrer">
              merch
            </a>{" "}
            nå!
          </p>
        ) : (
          <p className="ad">
            Unn deg litt{" "}
            <a href="https://merch.ramonasteaparty.com/" target="_blank" rel="noreferrer">
              merch
            </a>
            , så har du noe ekstra å glede deg til!
          </p>
        )}
        <a href="https://merch.ramonasteaparty.com/" target="_blank" rel="noreferrer">
          <img src={shop} alt="shop" className="banner" />
        </a>
      </div>

      <footer className="footer">
        <p>&copy; {currentYear} Chris November. All rights reserved.</p>
      </footer>
    </Fragment>
  );
}

export default App;
