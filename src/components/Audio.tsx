import { AudioOutput, MediaOutput } from "zebar";
import "./Audio.css";
import React from "react";

const BTheadsets = ["Headphones (WH-1000XM4)"];
const headsets = [
  "Headset Earphone (CORSAIR VOID PRO SURROUND USB Sound Adapter)",
];

const AudioIcon = ({ volume, mute }: { volume: number; mute: boolean }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 140 140">
      <g stroke="none">
        <path
          className="active"
          d="M 0 66.6 V 33.3 H 20 L 50 10 V 90 L 20 66.6 z"
        />
        <path
          className={`${volume > 0 ? "hidden" : "active"} cross`}
          d="M 70,25 L 85,40 L 100,25 L 110,35 L 95,50 L 110,65 L 100,75 L 85,60 L 70,75 L 60,65 L 75,50 L 60,35 Z"
        />
        {(() => {
          if (volume >= 75) {
            return (
              <>
                <path key={0} data-pos={"3"} className="wave active" />
                <path key={1} data-pos={"2"} className="wave active" />
                <path key={2} data-pos={"1"} className="wave active" />
                <path key={3} data-pos={"0"} className="wave active" />
              </>
            );
          }
          if (volume >= 50) {
            return (
              <>
                <path key={0} data-pos={"2"} className="wave active" />
                <path key={1} data-pos={"1"} className="wave active" />
                <path key={2} data-pos={"0"} className="wave active" />
                <path key={3} data-pos={"-1"} className="wave active" />
              </>
            );
          }
          if (volume >= 25) {
            return (
              <>
                <path key={0} data-pos={"1"} className="wave active" />
                <path key={1} data-pos={"0"} className="wave active" />
                <path key={2} data-pos={"-1"} className="wave active" />
                <path key={3} data-pos={"-1"} className="wave active" />
              </>
            );
          }
          if (volume > 0) {
            return (
              <>
                <path key={0} data-pos={"0"} className="wave active" />
                <path key={1} data-pos={"-1"} className="wave active" />
                <path key={2} data-pos={"-1"} className="wave active" />
                <path key={3} data-pos={"-1"} className="wave active" />
              </>
            );
          }
          return (
            <>
              <path key={0} data-pos={"-1"} className="wave active" />
              <path key={1} data-pos={"-1"} className="wave active" />
              <path key={2} data-pos={"-1"} className="wave active" />
              <path key={3} data-pos={"-1"} className="wave active" />
            </>
          );
        })()}
        {mute && (
          <path
            className="mute"
            d="M -5,50 a 60,60 0 0 0 120,0 a 60,60 0 0 0 -120,0 Z M 23.35,11.29 A 50,50 0 0 1 93.71,81.64 Z M 86.65,88.71 A 50,50 0 0 1 16.29,18.34 Z"
          />
        )}
      </g>
    </svg>
  );
};

const AudioComponent = React.memo(function Audio({
  audio,
  media,
}: {
  audio: AudioOutput | null;
  media: MediaOutput | null;
}) {
  if (audio === null || media === null || audio.defaultPlaybackDevice === null)
    return (
      <div className="widget audio">
        <div className="svgContainer">
          <AudioIcon volume={0} mute={true}></AudioIcon>
        </div>
      </div>
    );

  const { volume } = audio.defaultPlaybackDevice;
  return (
    <div className="widget audio">
      <div className="deviceIcon">
        {(() => {
          if (BTheadsets.includes(audio.defaultPlaybackDevice.name))
            return (
              <>
                <div className="nerd-icon" style={{ fontSize: "1.1em" }}>
                  󰋋
                </div>
                <div className="nerd-icon" style={{ fontSize: "1.25em" }}>
                  󰂯
                </div>
              </>
            );
          if (headsets.includes(audio.defaultPlaybackDevice.name))
            return (
              <>
                <div className="nerd-icon" style={{ fontSize: "1.25em" }}>
                  󰋋
                </div>
              </>
            );
          return (
            <div className="nerd-icon" style={{ fontSize: "1.25em" }}>
              󰓃
            </div>
          );
        })()}
      </div>
      <button
        type="button"
        className="mediaStatus"
        onClick={() => media.togglePlayPause()}
      >
        <span className="nerd-icon" style={{ paddingRight: "0.5em" }}>
          {media.currentSession?.isPlaying && ""}
          {!media.currentSession?.isPlaying && ""}
        </span>
      </button>
      <div className="svgContainer">
        <AudioIcon volume={volume} mute={false}></AudioIcon>
      </div>
      <span style={{ whiteSpace: "pre" }}>
        {audio.defaultPlaybackDevice.volume.toString().padStart(3, " ")}
      </span>
    </div>
  );
});

export default AudioComponent;
