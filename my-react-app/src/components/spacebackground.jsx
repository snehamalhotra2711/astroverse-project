import React, { useEffect, useRef } from "react";
import "./SpaceBackground.css";

function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationFrame;

    const mouse = { x: 0, y: 0 };

    let stars = [];
    let comets = [];

    const planets = [
      { name: "Mercury", orbit: 95, size: 6, speed: 0.025, angle: Math.random() * Math.PI * 2, color1: "#eeeeee", color2: "#777777" },
      { name: "Venus", orbit: 135, size: 9, speed: 0.019, angle: Math.random() * Math.PI * 2, color1: "#ffe2a4", color2: "#a9682c" },
      { name: "Earth", orbit: 180, size: 13, speed: 0.014, angle: Math.random() * Math.PI * 2, color1: "#53d8ff", color2: "#1557a6" },
      { name: "Mars", orbit: 230, size: 11, speed: 0.010, angle: Math.random() * Math.PI * 2, color1: "#ff7655", color2: "#7b2016" },
      { name: "Jupiter", orbit: 300, size: 22, speed: 0.006, angle: Math.random() * Math.PI * 2, color1: "#f5d9a6", color2: "#805b3d" },
      { name: "Saturn", orbit: 375, size: 19, speed: 0.004, angle: Math.random() * Math.PI * 2, color1: "#f2dfae", color2: "#806d45", ring: true }
    ];

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createStars();
      createComets();
    }

    function createStars() {
      const amount = Math.min(550, Math.floor((width * height) / 3500));

      stars = [];

      for (let i = 0; i < amount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.3,
          alpha: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.25 + 0.03,
          depth: Math.random() * 3 + 0.5,
          twinkle: Math.random() * 0.03 + 0.01,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function createComets() {
      comets = [];

      for (let i = 0; i < 4; i++) {
        comets.push({
          x: Math.random() * width,
          y: Math.random() * height,
          speed: Math.random() * 5 + 4,
          length: Math.random() * 70 + 50
        });
      }
    }

    function handleMouseMove(event) {
      mouse.x = (event.clientX / width - 0.5) * 2;
      mouse.y = (event.clientY / height - 0.5) * 2;
    }

    function drawBackground() {
      ctx.fillStyle = "#01030b";
      ctx.fillRect(0, 0, width, height);
    }

    function drawNebula() {
      const gradient1 = ctx.createRadialGradient(
        width * 0.15, height * 0.25, 0,
        width * 0.15, height * 0.25, width * 0.5
      );

      gradient1.addColorStop(0, "rgba(74,65,255,0.18)");
      gradient1.addColorStop(0.45, "rgba(70,35,180,0.08)");
      gradient1.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(
        width * 0.85, height * 0.7, 0,
        width * 0.85, height * 0.7, width * 0.45
      );

      gradient2.addColorStop(0, "rgba(180,50,255,0.12)");
      gradient2.addColorStop(0.5, "rgba(100,30,180,0.05)");
      gradient2.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);
    }

    function drawStars(time) {
      stars.forEach((star) => {
        star.y += star.speed;

        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
        }

        const twinkle = Math.sin(time * star.twinkle + star.phase) * 0.35;
        const alpha = Math.max(0.1, Math.min(1, star.alpha + twinkle));

        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.arc(
          star.x + mouse.x * star.depth * 7,
          star.y + mouse.y * star.depth * 7,
          star.radius * (star.depth * 0.5),
          0,
          Math.PI * 2
        );
        ctx.fill();
      });
    }

    function drawComets() {
      comets.forEach((comet) => {
        comet.x -= comet.speed;
        comet.y += comet.speed * 0.25;

        if (comet.x < -200 || comet.y > height + 100) {
          comet.x = width + Math.random() * 400;
          comet.y = Math.random() * height * 0.6;
        }

        const gradient = ctx.createLinearGradient(
          comet.x, comet.y,
          comet.x + comet.length,
          comet.y - comet.length * 0.25
        );

        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(1, "rgba(100,200,255,0.8)");

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.moveTo(comet.x, comet.y);
        ctx.lineTo(comet.x + comet.length, comet.y - comet.length * 0.25);
        ctx.stroke();

        ctx.beginPath();
        ctx.fillStyle = "#ffffff";
        ctx.arc(comet.x, comet.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawOrbit(centerX, centerY, radius) {
      ctx.beginPath();
      ctx.strokeStyle = "rgba(150,170,255,0.15)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 8]);

      ctx.ellipse(
        centerX, centerY,
        radius, radius * 0.42,
        -0.15, 0, Math.PI * 2
      );

      ctx.stroke();
      ctx.setLineDash([]);
    }

    function drawSun(centerX, centerY) {
      const glow = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, 110
      );

      glow.addColorStop(0, "rgba(255,255,220,1)");
      glow.addColorStop(0.15, "rgba(255,220,80,0.95)");
      glow.addColorStop(0.35, "rgba(255,150,30,0.3)");
      glow.addColorStop(1, "rgba(255,100,0,0)");

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 110, 0, Math.PI * 2);
      ctx.fill();

      const sun = ctx.createRadialGradient(
        centerX - 10, centerY - 10, 2,
        centerX, centerY, 34
      );

      sun.addColorStop(0, "#ffffff");
      sun.addColorStop(0.35, "#ffe76b");
      sun.addColorStop(0.7, "#ff9d22");
      sun.addColorStop(1, "#e95b10");

      ctx.fillStyle = sun;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 34, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawPlanet(planet, centerX, centerY) {
      planet.angle += planet.speed;

      const x = centerX + planet.orbit * Math.cos(planet.angle) + mouse.x * 7;
      const y = centerY + planet.orbit * 0.42 * Math.sin(planet.angle) + mouse.y * 7;

      const glow = ctx.createRadialGradient(
        x, y, 0, x, y, planet.size * 3
      );

      glow.addColorStop(0, "rgba(100,160,255,0.15)");
      glow.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, planet.size * 3, 0, Math.PI * 2);
      ctx.fill();

      if (planet.ring) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(-0.15);

        ctx.beginPath();
        ctx.ellipse(0, 0, planet.size * 1.9, planet.size * 0.6, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(230,210,160,0.7)";
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(0, 0, planet.size * 2.35, planet.size * 0.75, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(180,160,110,0.35)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();
      }

      const gradient = ctx.createRadialGradient(
        x - planet.size * 0.4,
        y - planet.size * 0.4,
        1,
        x, y, planet.size
      );

      gradient.addColorStop(0, planet.color1);
      gradient.addColorStop(0.6, planet.color2);
      gradient.addColorStop(1, "#030712");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.size, 0, Math.PI * 2);
      ctx.fill();

      if (planet.name === "Earth") {
        ctx.beginPath();
        ctx.arc(x, y, planet.size + 3, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(80,190,255,0.45)";
        ctx.lineWidth = 2;
        ctx.stroke();

        const moonAngle = planet.angle * 4;
        const moonX = x + 26 * Math.cos(moonAngle);
        const moonY = y + 11 * Math.sin(moonAngle);

        ctx.beginPath();
        ctx.fillStyle = "#c7ccd8";
        ctx.arc(moonX, moonY, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function animate(time) {
      drawBackground();
      drawNebula();
      drawStars(time);
      drawComets();

      // Keep the solar system to the right on desktop.
      // This leaves the left side clearer for homepage content.
      const centerX = width > 900 ? width * 0.78 : width * 0.5;
      const centerY = height * 0.53;

      planets.forEach((planet) => {
        drawOrbit(centerX, centerY, planet.orbit);
      });

      drawSun(centerX, centerY);

      planets.forEach((planet) => {
        drawPlanet(planet, centerX, centerY);
      });

      animationFrame = requestAnimationFrame(animate);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="spaceCanvas" aria-hidden="true" />;
}

export default SpaceBackground;