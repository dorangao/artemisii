"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  clamp,
  EARTH,
  getMissionStateAt,
  getMoonPositionAt,
  getTrajectorySamples,
  MISSION_DURATION_DAYS,
  MOON,
  radiusToPx,
  SIMULATION_DURATION_MS,
  toCanvasPoint,
  type VehicleMode,
} from "@/lib/artemisTrajectory";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getCurrentMoment, getUpcomingMoment, MISSION_MOMENTS } from "@/lib/missionMoments";

const TRAJECTORY_SAMPLES = getTrajectorySamples();
const COMPLETION_STEPS = TRAJECTORY_SAMPLES.length - 1;
const MOON_TRACK_SAMPLES = Array.from({ length: 90 }, (_, index) => getMoonPositionAt(index / 89));
const STAR_FIELD = Array.from({ length: 120 }, (_, index) => ({
  x: ((index * 83) % 997) / 997,
  y: ((index * 137 + 47) % 761) / 761,
  size: ((index * 19) % 3) + 1,
  alpha: 0.18 + (((index * 29) % 70) / 100),
}));

function drawArrow(
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
) {
  const angle = Math.atan2(toY - fromY, toX - fromX);
  const headLength = 8;

  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(
    toX - headLength * Math.cos(angle - Math.PI / 6),
    toY - headLength * Math.sin(angle - Math.PI / 6),
  );
  ctx.lineTo(
    toX - headLength * Math.cos(angle + Math.PI / 6),
    toY - headLength * Math.sin(angle + Math.PI / 6),
  );
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawRocketStack(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  headingRad: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(headingRad + Math.PI / 2);

  ctx.fillStyle = "#f3eee4";
  ctx.fillRect(-6, -34, 12, 44);
  ctx.fillStyle = "#d5672e";
  ctx.fillRect(-4, -16, 8, 24);
  ctx.fillStyle = "#e8e0d4";
  ctx.beginPath();
  ctx.moveTo(0, -48);
  ctx.lineTo(8, -34);
  ctx.lineTo(-8, -34);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#d6cdc0";
  ctx.fillRect(-14, -18, 5, 30);
  ctx.fillRect(9, -18, 5, 30);
  ctx.fillStyle = "#ff955c";
  ctx.beginPath();
  ctx.moveTo(-10, 12);
  ctx.lineTo(-14, 22);
  ctx.lineTo(-6, 22);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, 12);
  ctx.lineTo(6, 22);
  ctx.lineTo(14, 22);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(-4, 26);
  ctx.lineTo(4, 26);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawOrion(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  headingRad: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(headingRad);

  ctx.fillStyle = "#cdd4d5";
  ctx.beginPath();
  ctx.moveTo(16, 0);
  ctx.lineTo(2, -8);
  ctx.lineTo(-4, -8);
  ctx.lineTo(-8, 0);
  ctx.lineTo(-4, 8);
  ctx.lineTo(2, 8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#99a2a7";
  ctx.fillRect(-18, -6, 12, 12);
  ctx.fillStyle = "#ec7b43";
  ctx.fillRect(-6, -5, 6, 10);

  ctx.strokeStyle = "#5dd8cc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, -1);
  ctx.lineTo(-34, -12);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-12, 1);
  ctx.lineTo(-34, 12);
  ctx.stroke();

  ctx.strokeStyle = "#9be2dd";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-34, -12);
  ctx.lineTo(-52, -12);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-34, 12);
  ctx.lineTo(-52, 12);
  ctx.stroke();

  ctx.restore();
}

function drawCapsule(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  headingRad: number,
  progress: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(headingRad + Math.PI / 2);

  ctx.fillStyle = "#efe7d8";
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(11, 8);
  ctx.lineTo(-11, 8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#f08c54";
  ctx.fillRect(-11, 8, 22, 4);

  if (progress > 0.98) {
    ctx.strokeStyle = "#d9d1c2";
    ctx.lineWidth = 1.6;
    [-10, 0, 10].forEach((offset) => {
      ctx.beginPath();
      ctx.moveTo(offset * 0.35, -14);
      ctx.lineTo(offset, -42);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(offset, -48, 9, Math.PI, 0);
      ctx.fillStyle = "#f4efe6";
      ctx.fill();
    });
  }

  ctx.restore();
}

function drawVehicle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  headingRad: number,
  vehicleMode: VehicleMode,
  progress: number,
) {
  if (vehicleMode === "stack") {
    drawRocketStack(ctx, x, y, headingRad);
    return;
  }

  if (vehicleMode === "capsule") {
    drawCapsule(ctx, x, y, headingRad, progress);
    return;
  }

  drawOrion(ctx, x, y, headingRad);
}

function applyTemplate(template: string, values: Record<string, string>) {
  return Object.entries(values).reduce(
    (output, [key, value]) => output.replaceAll(`{${key}}`, value),
    template,
  );
}

type FlightSimulatorProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export default function FlightSimulator({ locale, dictionary }: FlightSimulatorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const playbackRateRef = useRef(1);
  const { simulator } = dictionary;

  const [progress, setProgress] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  const missionState = useMemo(() => getMissionStateAt(progress), [progress]);
  const activeMoment = useMemo(() => getCurrentMoment(progress), [progress]);
  const upcomingMoment = useMemo(() => getUpcomingMoment(progress), [progress]);

  const decimalFormatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
    [locale],
  );
  const integerFormatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        maximumFractionDigits: 0,
      }),
    [locale],
  );

  const formatMissionDayLabel = (value: number) =>
    applyTemplate(simulator.missionDayTemplate, {
      day: decimalFormatter.format(value * MISSION_DURATION_DAYS),
    });

  const formatDistanceKmLabel = (kilometers: number) => {
    if (kilometers >= 100_000) {
      return `${integerFormatter.format(Math.round(kilometers / 1_000))}k ${simulator.distanceUnits.km}`;
    }

    return `${integerFormatter.format(Math.round(kilometers))} ${simulator.distanceUnits.km}`;
  };

  const formatDistanceMilesLabel = (kilometers: number) =>
    `${integerFormatter.format(Math.round(kilometers * 0.621371))} ${simulator.distanceUnits.mi}`;

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
    lastTimestampRef.current = null;
  }, [playbackRate]);

  useEffect(() => {
    const scheduleNext = (callback: (timestamp: number) => void) => {
      if (document.visibilityState === "visible") {
        rafRef.current = window.requestAnimationFrame(callback);
        return;
      }

      timeoutRef.current = window.setTimeout(() => callback(performance.now()), 16);
    };

    const tick = (timestamp: number) => {
      if (lastTimestampRef.current == null) {
        lastTimestampRef.current = timestamp;
        scheduleNext(tick);
        return;
      }

      const delta = timestamp - lastTimestampRef.current;
      lastTimestampRef.current = timestamp;

      if (playbackRateRef.current !== 0) {
        const nextProgress = clamp(
          progressRef.current + (delta / SIMULATION_DURATION_MS) * playbackRateRef.current,
          0,
          1,
        );

        if (nextProgress !== progressRef.current) {
          progressRef.current = nextProgress;
          setProgress(nextProgress);
        }

        if (nextProgress === 0 || nextProgress === 1) {
          playbackRateRef.current = 0;
          setPlaybackRate(0);
        }
      }

      scheduleNext(tick);
    };

    scheduleNext(tick);

    return () => {
      if (rafRef.current != null) {
        window.cancelAnimationFrame(rafRef.current);
      }

      if (timeoutRef.current != null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    const background = context.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    background.addColorStop(0, "#060809");
    background.addColorStop(1, "#0e1413");
    context.fillStyle = background;
    context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    STAR_FIELD.forEach((star) => {
      context.beginPath();
      context.arc(
        star.x * CANVAS_WIDTH,
        star.y * CANVAS_HEIGHT,
        star.size,
        0,
        Math.PI * 2,
      );
      context.fillStyle = `rgba(244, 239, 230, ${star.alpha})`;
      context.fill();
    });

    const earthCenter = toCanvasPoint(EARTH.x, EARTH.y);
    const moonCenter = toCanvasPoint(missionState.moonX, missionState.moonY);
    const earthRadius = Math.max(radiusToPx(EARTH.radiusKm), 34);
    const moonRadius = Math.max(radiusToPx(MOON.radiusKm), 26);
    const moonOrbitRadius = radiusToPx(MOON.orbitRadiusKm);
    const moonSoiRadius = radiusToPx(MOON.soiKm);

    context.beginPath();
    context.arc(earthCenter.x, earthCenter.y, moonOrbitRadius, 0, Math.PI * 2);
    context.strokeStyle = "rgba(244, 239, 230, 0.09)";
    context.lineWidth = 1;
    context.stroke();

    context.beginPath();
    MOON_TRACK_SAMPLES.forEach((sample, index) => {
      const point = toCanvasPoint(sample.x, sample.y);
      if (index === 0) {
        context.moveTo(point.x, point.y);
      } else {
        context.lineTo(point.x, point.y);
      }
    });
    context.strokeStyle = "rgba(94, 216, 206, 0.18)";
    context.lineWidth = 1.6;
    context.stroke();

    context.beginPath();
    context.arc(moonCenter.x, moonCenter.y, moonSoiRadius, 0, Math.PI * 2);
    context.setLineDash([8, 8]);
    context.strokeStyle = "rgba(94, 216, 206, 0.18)";
    context.lineWidth = 1.5;
    context.stroke();
    context.setLineDash([]);

    context.beginPath();
    context.moveTo(earthCenter.x + earthRadius, earthCenter.y);
    context.lineTo(moonCenter.x - moonRadius, moonCenter.y);
    context.strokeStyle = "rgba(240, 179, 91, 0.15)";
    context.lineWidth = 1;
    context.stroke();

    context.beginPath();
    TRAJECTORY_SAMPLES.forEach((sample, index) => {
      const point = toCanvasPoint(sample.x, sample.y);
      if (index === 0) {
        context.moveTo(point.x, point.y);
      } else {
        context.lineTo(point.x, point.y);
      }
    });
    context.strokeStyle = "rgba(244, 239, 230, 0.16)";
    context.lineWidth = 3;
    context.stroke();

    const completedIndex = Math.max(0, Math.round(progress * COMPLETION_STEPS));
    context.beginPath();
    TRAJECTORY_SAMPLES.slice(0, completedIndex + 1).forEach((sample, index) => {
      const point = toCanvasPoint(sample.x, sample.y);
      if (index === 0) {
        context.moveTo(point.x, point.y);
      } else {
        context.lineTo(point.x, point.y);
      }
    });
    context.strokeStyle = "#ff8f5a";
    context.lineWidth = 4.5;
    context.stroke();

    const earthGlow = context.createRadialGradient(
      earthCenter.x,
      earthCenter.y,
      earthRadius * 0.6,
      earthCenter.x,
      earthCenter.y,
      earthRadius * 2.3,
    );
    earthGlow.addColorStop(0, "rgba(74, 166, 227, 0.55)");
    earthGlow.addColorStop(1, "rgba(74, 166, 227, 0)");
    context.fillStyle = earthGlow;
    context.beginPath();
    context.arc(earthCenter.x, earthCenter.y, earthRadius * 2.3, 0, Math.PI * 2);
    context.fill();

    const earthGradient = context.createRadialGradient(
      earthCenter.x - earthRadius * 0.35,
      earthCenter.y - earthRadius * 0.45,
      earthRadius * 0.25,
      earthCenter.x,
      earthCenter.y,
      earthRadius,
    );
    earthGradient.addColorStop(0, "#73d0d0");
    earthGradient.addColorStop(0.55, "#2d8ec3");
    earthGradient.addColorStop(1, "#144267");
    context.fillStyle = earthGradient;
    context.beginPath();
    context.arc(earthCenter.x, earthCenter.y, earthRadius, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "rgba(104, 214, 160, 0.58)";
    context.beginPath();
    context.ellipse(
      earthCenter.x - earthRadius * 0.12,
      earthCenter.y - earthRadius * 0.18,
      earthRadius * 0.4,
      earthRadius * 0.2,
      -0.4,
      0,
      Math.PI * 2,
    );
    context.fill();
    context.beginPath();
    context.ellipse(
      earthCenter.x + earthRadius * 0.22,
      earthCenter.y + earthRadius * 0.14,
      earthRadius * 0.25,
      earthRadius * 0.13,
      0.2,
      0,
      Math.PI * 2,
    );
    context.fill();

    const moonGradient = context.createRadialGradient(
      moonCenter.x - moonRadius * 0.3,
      moonCenter.y - moonRadius * 0.35,
      moonRadius * 0.2,
      moonCenter.x,
      moonCenter.y,
      moonRadius,
    );
    moonGradient.addColorStop(0, "#e8dfd2");
    moonGradient.addColorStop(0.6, "#9b9488");
    moonGradient.addColorStop(1, "#5f5b54");
    context.fillStyle = moonGradient;
    context.beginPath();
    context.arc(moonCenter.x, moonCenter.y, moonRadius, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "rgba(38, 36, 35, 0.38)";
    context.beginPath();
    context.arc(moonCenter.x + moonRadius * 0.38, moonCenter.y, moonRadius * 0.9, 0, Math.PI * 2);
    context.fill();

    [
      { x: -0.25, y: -0.22, r: 0.18 },
      { x: 0.18, y: -0.08, r: 0.11 },
      { x: -0.02, y: 0.22, r: 0.14 },
    ].forEach((crater) => {
      context.beginPath();
      context.arc(
        moonCenter.x + crater.x * moonRadius,
        moonCenter.y + crater.y * moonRadius,
        crater.r * moonRadius,
        0,
        Math.PI * 2,
      );
      context.fillStyle = "rgba(76, 72, 69, 0.3)";
      context.fill();
    });

    MISSION_MOMENTS.forEach((moment) => {
      const point = toCanvasPoint(getMissionStateAt(moment.t).x, getMissionStateAt(moment.t).y);
      const isActive = activeMoment?.id === moment.id;

      context.beginPath();
      context.arc(point.x, point.y, isActive ? 7.5 : 5.5, 0, Math.PI * 2);
      context.fillStyle = isActive ? "#5ed8ce" : "#f0b35b";
      context.fill();
      context.strokeStyle = "#09110f";
      context.lineWidth = 3;
      context.stroke();
    });

    const craft = toCanvasPoint(missionState.x, missionState.y);
    const earthArrowLength = 34 + missionState.earthPullShare * 58;
    const moonArrowLength = 24 + missionState.moonPullShare * 52;
    const earthDirection = Math.atan2(earthCenter.y - craft.y, earthCenter.x - craft.x);
    const moonDirection = Math.atan2(moonCenter.y - craft.y, moonCenter.x - craft.x);

    drawArrow(
      context,
      craft.x,
      craft.y,
      craft.x + Math.cos(earthDirection) * earthArrowLength,
      craft.y + Math.sin(earthDirection) * earthArrowLength,
      "rgba(94, 216, 206, 0.72)",
    );
    drawArrow(
      context,
      craft.x,
      craft.y,
      craft.x + Math.cos(moonDirection) * moonArrowLength,
      craft.y + Math.sin(moonDirection) * moonArrowLength,
      "rgba(240, 179, 91, 0.72)",
    );

    drawVehicle(
      context,
      craft.x,
      craft.y,
      missionState.headingRad,
      missionState.vehicleMode,
      progress,
    );

    context.fillStyle = "rgba(244, 239, 230, 0.85)";
    context.font = "600 15px var(--font-geist-sans), sans-serif";
    context.fillText(simulator.canvas.earth, earthCenter.x - 20, earthCenter.y + earthRadius + 24);
    context.fillText(simulator.canvas.moonNow, moonCenter.x - 30, moonCenter.y + moonRadius + 24);
    context.fillText(simulator.canvas.lunarSoi, moonCenter.x - 24, moonCenter.y - moonSoiRadius - 12);

    if (missionState.commBlackout) {
      context.fillStyle = "#ff8f5a";
      context.font = "600 14px var(--font-geist-sans), sans-serif";
      context.fillText(simulator.canvas.farSideCommBlackout, craft.x + 18, craft.y - 16);
    }
  }, [activeMoment, missionState, progress, simulator.canvas.earth, simulator.canvas.farSideCommBlackout, simulator.canvas.lunarSoi, simulator.canvas.moonNow]);

  const handlePlaybackChange = (rate: number) => {
    lastTimestampRef.current = null;
    setPlaybackRate(rate);
  };

  const handleScrub = (value: number) => {
    const nextProgress = clamp(value, 0, 1);
    progressRef.current = nextProgress;
    lastTimestampRef.current = null;
    setProgress(nextProgress);
  };

  const phaseCopy = activeMoment
    ? simulator.moments[activeMoment.id]
    : {
        label: simulator.moments[upcomingMoment.id].label,
        detail: simulator.moments[upcomingMoment.id].detail,
        note: `${simulator.panels.nextPrefix}: ${simulator.moments[upcomingMoment.id].note}`,
      };

  const launchMoonAngleDeg = ((MOON.initialAngleRad * 180) / Math.PI + 360) % 360;
  const moonAdvanceDeg = (missionState.moonAngleDeg - launchMoonAngleDeg + 360) % 360;

  const telemetry = [
    {
      label: simulator.telemetry.missionClock,
      value: formatMissionDayLabel(progress),
      helper: simulator.missionSpanHelper,
    },
    {
      label: simulator.telemetry.rangeFromEarth,
      value: formatDistanceKmLabel(missionState.distanceFromEarthKm),
      helper: formatDistanceMilesLabel(missionState.distanceFromEarthKm),
    },
    {
      label: simulator.telemetry.rangeFromMoon,
      value: formatDistanceKmLabel(missionState.distanceFromMoonKm),
      helper: formatDistanceMilesLabel(missionState.distanceFromMoonKm),
    },
    {
      label: simulator.telemetry.moonAdvance,
      value: `${integerFormatter.format(Math.round(moonAdvanceDeg))}°`,
      helper: simulator.telemetry.moonAdvanceHelper,
    },
    {
      label: simulator.telemetry.gravityDriver,
      value: `${integerFormatter.format(Math.round(missionState.earthPullShare * 100))}% ${simulator.canvas.earth} / ${integerFormatter.format(Math.round(missionState.moonPullShare * 100))}% ${simulator.canvas.moonNow}`,
      helper: missionState.inLunarSoi
        ? simulator.telemetry.lunarSteering
        : simulator.telemetry.earthPulling,
    },
  ];

  return (
    <section className="grid gap-8 pb-10 xl:grid-cols-[minmax(0,1.72fr)_23rem] xl:items-start">
      <div className="grid gap-6">
        <div
          className="overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--background-elevated)]"
          style={{ boxShadow: "var(--elevated-shadow)" }}
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="block h-auto w-full"
          />
        </div>

        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handlePlaybackChange(1)}
              className={`rounded-[8px] border px-4 py-2 text-sm font-medium transition ${
                playbackRate === 1
                  ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] text-[#07100f]"
                  : "border-[var(--border-interactive)] bg-[var(--background-button)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--background-button-hover)]"
              }`}
            >
              {simulator.controls.play}
            </button>
            <button
              type="button"
              onClick={() => handlePlaybackChange(0)}
              className={`rounded-[8px] border px-4 py-2 text-sm font-medium transition ${
                playbackRate === 0
                  ? "border-[var(--accent-orange)] bg-[var(--accent-orange)] text-[#1a100c]"
                  : "border-[var(--border-interactive)] bg-[var(--background-button)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--background-button-hover)]"
              }`}
            >
              {simulator.controls.pause}
            </button>
            <button
              type="button"
              onClick={() => handlePlaybackChange(-1)}
              className={`rounded-[8px] border px-4 py-2 text-sm font-medium transition ${
                playbackRate === -1
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#1a1308]"
                  : "border-[var(--border-interactive)] bg-[var(--background-button)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--background-button-hover)]"
              }`}
            >
              {simulator.controls.reverse}
            </button>
            <button
              type="button"
              onClick={() => {
                handlePlaybackChange(0);
                handleScrub(0);
              }}
              className="rounded-[8px] border border-[var(--border-interactive)] bg-transparent px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-hover)] hover:bg-[var(--background-button)]"
            >
              {simulator.controls.reset}
            </button>
          </div>

          <div className="grid gap-3">
            <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
              <span>{simulator.timeline.label}</span>
              <span>{formatMissionDayLabel(progress)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={progress}
              onChange={(event) => handleScrub(Number(event.target.value))}
              className="flight-range"
              aria-label={simulator.timeline.label}
            />
            <div className="flex justify-between text-xs uppercase tracking-[0.12em] text-[var(--text-timeline)]">
              <span>{simulator.timeline.markers.launch}</span>
              <span>{simulator.timeline.markers.tli}</span>
              <span>{simulator.timeline.markers.farSide}</span>
              <span>{simulator.timeline.markers.return}</span>
              <span>{simulator.timeline.markers.splashdown}</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {MISSION_MOMENTS.map((moment) => {
              const isSelected = Math.abs(progress - moment.t) < 0.05;
              const momentCopy = simulator.moments[moment.id];

              return (
                <button
                  key={moment.id}
                  type="button"
                  onClick={() => handleScrub(moment.t)}
                  className={`rounded-[8px] border px-4 py-3 text-left transition ${
                    isSelected
                      ? "border-[var(--accent-teal)] bg-[var(--accent-teal-surface)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--background-panel)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--background-panel-hover)]"
                  }`}
                >
                  <div className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    {formatMissionDayLabel(moment.t)}
                  </div>
                  <div className="mt-1 text-base font-semibold">{momentCopy.label}</div>
                  <div className="mt-2 text-sm leading-6 text-[var(--text-tertiary)]">{momentCopy.note}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="grid gap-6 border-t border-[var(--border-faint)] pt-6 xl:border-t-0 xl:border-l xl:pl-8 xl:pt-0">
        <div className="grid gap-3">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">{simulator.activePhase}</p>
          <div>
            <h2 className="text-3xl font-semibold text-[var(--text-primary)]">{phaseCopy.label}</h2>
            <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">{phaseCopy.detail}</p>
            <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">{phaseCopy.note}</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          {telemetry.map((card) => (
            <div
              key={card.label}
              className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--background-panel)] px-4 py-4"
            >
              <div className="text-xs uppercase tracking-[0.12em] text-[var(--text-subtle)]">{card.label}</div>
              <div className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">{card.value}</div>
              <div className="mt-2 text-sm text-[var(--text-tertiary)]">{card.helper}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--background-panel)] px-4 py-4">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {simulator.panels.whyItComesHome}
          </p>
          <p className="text-sm leading-7 text-[var(--text-secondary)]">
            {simulator.panels.returnExplanation}
          </p>
          <div className="grid gap-2 text-sm text-[var(--text-tertiary)]">
            <div>
              {simulator.panels.vehicle}:{" "}
              <span className="text-[var(--text-primary)]">
                {missionState.vehicleMode === "stack"
                  ? simulator.status.vehicleStack
                  : missionState.vehicleMode === "orion"
                    ? simulator.status.vehicleOrion
                    : simulator.status.vehicleCapsule}
              </span>
            </div>
            <div>
              {simulator.panels.comms}:{" "}
              <span className="text-[var(--text-primary)]">
                {missionState.commBlackout
                  ? simulator.status.commsBlocked
                  : simulator.status.commsAvailable}
              </span>
            </div>
            <div>
              {simulator.panels.returnCorridor}:{" "}
              <span className="text-[var(--text-primary)]">
                {missionState.freeReturnLocked
                  ? simulator.status.returnLocked
                  : simulator.status.returnSettingUp}
              </span>
            </div>
            <div>
              {simulator.panels.moonMotion}:{" "}
              <span className="text-[var(--text-primary)]">{`${integerFormatter.format(Math.round(moonAdvanceDeg))}°`}</span>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">{simulator.panels.modelNote}</p>
          <p className="text-sm leading-7 text-[var(--text-tertiary)]">
            {simulator.panels.modelNoteBody}
          </p>
        </div>
      </aside>
    </section>
  );
}
