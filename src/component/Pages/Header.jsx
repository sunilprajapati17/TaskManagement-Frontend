import React from "react";
import Lottie from "react-lottie";
import { Container, Col, Row } from "react-bootstrap";
import Typewriter from "typewriter-effect";
import animationData from "../../assets/animation.json";
import "../../componentcss/Header.css";

export default function Header() {
  new Typewriter("#typewriter", {
    strings: ["Hello", "World"],
    autoStart: true,
  });

  const defaultOptions = {
    loop: true, // Set to true for looping animation
    autoplay: true, // Set to true for automatic playback
    animationData: animationData, // Your imported Lottie JSON data
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice", // Adjust as needed
    },
  };

  return (
    <>
      <h1 className="headingText">
        Organize Your Day, Boost Your
        <span>
          <Typewriter
            options={{
              strings: ["Efficiency", "Focus", "Success"],
              autoStart: true,
              loop: true,
            }}
          />
        </span>
      </h1>

      <Container>
        <Row>
          <Col>
            <div>
              <Lottie height={"100%"}
  width={"100%"}
  style={{ maxWidth: "600px", margin: "0 auto" }} options={defaultOptions}  h/>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}
