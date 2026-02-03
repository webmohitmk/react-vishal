import React from "react";
import "./industriessection.css";

const industries = [
  { title: "Social\nNetworking", icon: "bi-diagram-3-fill", bg: "bg1" },
  { title: "Digital\nMarketing", icon: "bi-megaphone-fill", bg: "bg2" },
  { title: "Ecommerce\nDevelopment", icon: "bi-laptop-fill", bg: "bg3" },
  { title: "Video\nService", icon: "bi-camera-reels-fill", bg: "bg4" },

  { title: "Banking\nService", icon: "bi-bank2", bg: "bg5" },
  { title: "Enterprise\nService", icon: "bi-buildings-fill", bg: "bg6" },
  { title: "Education\nService", icon: "bi-mortarboard-fill", bg: "bg7" },
  { title: "Tour and\nTravels", icon: "bi-compass-fill", bg: "bg8" },

  { title: "Health\nService", icon: "bi-heart-pulse-fill", bg: "bg9" },
  { title: "Event & Ticket", icon: "bi-ticket-perforated-fill", bg: "bg10" },
  { title: "Restaurant\nService", icon: "bi-egg-fried", bg: "bg11" },
  { title: "Business\nConsultant", icon: "bi-briefcase-fill", bg: "bg12" },
];

export default function IndustriesSection() {
  return (
    <section className="industries-section py-5">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* LEFT CONTENT */}
          <div className="col-lg-5">
            <p className="industries-small-title mb-2">INDUSTRIES WE WORK FOR</p>

            <h2 className="industries-heading mb-3">
              Helping <br />
              Businesses in All <br />
              Domains
            </h2>

            <p className="industries-desc mb-0">
              Successfully delivered digital products Lorem Ipsum is simply
              dummy text of the printing and typesetting industry.
            </p>
          </div>

          {/* RIGHT GRID */}
          <div className="col-lg-7">
            <div className="row g-4">
              {industries.map((item, index) => (
                <div className="col-6 col-md-3" key={index}>
                  <div className={`industry-card ${item.bg}`}>
                    <div className="industry-icon">
                      <i className={`bi ${item.icon}`}></i>
                    </div>

                    <p className="industry-title mb-0">
                      {item.title.split("\n").map((line, i) => (
                        <span key={i}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* END RIGHT */}
        </div>
      </div>
    </section>
  );
}
