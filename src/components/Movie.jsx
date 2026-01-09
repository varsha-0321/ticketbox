import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";

const IMAGE_API = "https://image.tmdb.org/t/p/w500";
const TIMINGS = ["10:30 AM", "03:00 PM", "06:00 PM", "09:00 PM"];

const Movie = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const movieState = location.state || {};
  const { title = "No Title", overview = "No Overview", poster_path = "" } = movieState;

  const [latLng, setLatLng] = useState({});
  const [theatres, setTheatres] = useState([]);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatLng({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    }
  }, []);

  useEffect(() => {
    if (latLng.lat && latLng.lng) {
      const geoAPI = `https://api.geoapify.com/v2/places?categories=entertainment.cinema&filter=circle:${latLng.lng},${latLng.lat},5000&bias=proximity:${latLng.lng},${latLng.lat}&limit=20&apiKey=47510b0deab946ddadba813c804bc5e8`;

      axios.get(geoAPI).then((res) => {
        const featuresArr = res.data.features;
        const names = featuresArr.map((feature) => feature.properties.name);
        setTheatres(names);
      });
    }
  }, [latLng]);

  return (
    <div>
      <Row>
        <Col>
          <div style={{ padding: 70 }}>
            {poster_path && (
              <img
                style={{ borderRadius: 8, marginBottom: 24 }}
                src={IMAGE_API + poster_path}
                alt="Movie Poster"
                height={300}
                width={250}
              />
            )}
            <h4>{title}</h4>
            <div>{overview}</div>
          </div>
        </Col>
        <Col style={{ padding: 70 }}>
          <div>
            {theatres.map((theatre, index) => (
              <div key={index} style={{ marginBottom: 20 }}>
                <h5 style={{ marginBottom: 10 }}>{theatre}</h5>
                {TIMINGS.map((time) => (
                  <Button
                    onClick={() => navigate("/select", { state: { title } })}
                    key={time}
                    style={{ marginRight: 20 }}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Movie;
