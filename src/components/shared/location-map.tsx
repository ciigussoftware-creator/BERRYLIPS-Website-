"use client";
import { useState } from "react";
import { ArrowUpRight, MapPin, Map } from "lucide-react";
import { site } from "@/config/site";
import { Berry } from "./berry";
export function LocationMap() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="map-wrap">
      <div className="map-heading">
        <span>
          <MapPin size={15} />
          {site.location}
        </span>
        <a
          href={site.mapsUrl}
          aria-label="Open location in Google Maps"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ArrowUpRight size={19} />
        </a>
      </div>
      <div className="location-canvas">
        {loaded ? (
          <iframe
            src={site.mapEmbedUrl}
            title="BERRYLIPS location in Nugegoda on Google Maps"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <>
            <svg
              className="location-art"
              viewBox="0 0 600 440"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <rect width="600" height="440" fill="#f0e9dd" />
              <g fill="#e3dccd">
                <rect x="-40" y="-30" width="190" height="145" rx="30" transform="rotate(-15)" />
                <rect x="190" y="-100" width="190" height="180" rx="22" transform="rotate(-15)" />
                <rect x="420" y="-100" width="210" height="180" rx="25" transform="rotate(-15)" />
                <rect x="40" y="135" width="140" height="155" rx="24" transform="rotate(-15)" />
                <rect x="235" y="110" width="170" height="155" rx="24" transform="rotate(-15)" />
                <rect x="445" y="120" width="210" height="155" rx="24" transform="rotate(-15)" />
                <rect x="50" y="335" width="150" height="180" rx="24" transform="rotate(-15)" />
                <rect x="240" y="310" width="170" height="180" rx="24" transform="rotate(-15)" />
                <rect x="450" y="310" width="200" height="200" rx="24" transform="rotate(-15)" />
              </g>
              <path d="M-30 315C190 360 265 152 630 186" stroke="#fff8f0" strokeWidth="32" />
              <path d="M165-30 315 470" stroke="#fff8f0" strokeWidth="24" />
              <path d="m480-40 140 500" stroke="#fff8f0" strokeWidth="24" />
              <path
                d="M-30 315C190 360 265 152 630 186"
                stroke="#d9c7b5"
                strokeWidth="1"
                strokeDasharray="5 7"
              />
              <g fill="#c2cfb3">
                <circle cx="90" cy="88" r="23" />
                <circle cx="112" cy="72" r="22" />
                <circle cx="67" cy="73" r="16" />
                <circle cx="453" cy="343" r="29" />
                <circle cx="478" cy="326" r="19" />
                <circle cx="432" cy="319" r="20" />
              </g>
            </svg>
            <div className="location-pin">
              <span>
                <Berry />
              </span>
              <div>
                {site.name}
                <small>A sweet stop in Nugegoda</small>
              </div>
            </div>
            <button className="load-map" onClick={() => setLoaded(true)}>
              <Map size={15} />
              Load Google Maps
              <ArrowUpRight size={14} />
            </button>
          </>
        )}
      </div>
      <div className="map-caption">
        {loaded ? (
          <>
            For precise directions,{" "}
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
              open in Google Maps ↗
            </a>
          </>
        ) : (
          "Location illustration · Load Google Maps for precise directions."
        )}
      </div>
    </div>
  );
}
