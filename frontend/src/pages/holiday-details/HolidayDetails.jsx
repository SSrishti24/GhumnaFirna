
import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";

import { holidayData } from "../../data/holidayData";

import DayWiseItinerary from "../../components/day-wise-itinerary/DayWiseItinerary";
import PackageInclusions from "../../components/package-inclusions/PackageInclusions";
import AdditionalInfo from "../../components/additional-info/AdditionalInfo";
import PackageBookingSidebar from "../../components/package-booking-sidebar/PackageBookingSidebar";

import "./HolidayDetails.scss";

function HolidayDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");

  // Find destination using slug
  const holiday = holidayData.find(
    (item) => item.slug === id
  );

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);

    document.getElementById(tabId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    const sectionIds = [
      "overview",
      "itinerary",
      "inclusions",
      "additional-info",
    ];

    const handleScroll = () => {
      let currentSection = "overview";

      sectionIds.forEach((sectionId) => {
        const section = document.getElementById(sectionId);

        if (section && section.getBoundingClientRect().top <= 170) {
          currentSection = sectionId;
        }
      });

      setActiveTab(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [id]);

  if (!holiday) {
    return (
      <>
        <Navbar />

        <div className="holiday-details__not-found">
          <h2>Holiday Destination Not Found</h2>

          <button onClick={() => navigate("/holidays")}>
            Explore Holidays
          </button>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="holiday-details">
        <div className="container">
          <div className="holiday-details__container">

            {/* Left Side */}
            <div className="holiday-details__left">

              {/* Breadcrumb */}
              <div className="holiday-details__breadcrumb">
                <Link to="/">Home</Link>
                <i className="bi bi-chevron-right"></i>

                <Link to="/holidays">Holidays</Link>
                <i className="bi bi-chevron-right"></i>

                <span>{holiday.name}</span>
              </div>

              {/* Holiday Header */}
              <div className="holiday-details__header">
                <div className="holiday-details__title-content">

                  <div className="holiday-details__title-info">
                    <h1>{holiday.name}</h1>

                    <p className="holiday-details__location">
                      <i className="bi bi-geo-alt-fill"></i>
                      {holiday.location}
                    </p>
                  </div>

                  <span className="holiday-details__tag">
                    {holiday.category}
                  </span>

                </div>

                <p className="holiday-details__stay">
                  {holiday.duration} Experience
                </p>
              </div>

              {/* Holiday Image */}
              <div className="holiday-details__image">
                <img
                  src={holiday.image}
                  alt={holiday.name}
                />
              </div>

              {/* Sticky Tabs */}
              <nav className="holiday-details__tabs">
                <button
                  type="button"
                  className={activeTab === "overview" ? "active" : ""}
                  onClick={() => handleTabClick("overview")}
                >
                  Overview
                </button>

                <button
                  type="button"
                  className={activeTab === "itinerary" ? "active" : ""}
                  onClick={() => handleTabClick("itinerary")}
                >
                  Itinerary
                </button>

                <button
                  type="button"
                  className={activeTab === "inclusions" ? "active" : ""}
                  onClick={() => handleTabClick("inclusions")}
                >
                  Inclusions / Exclusions
                </button>

                <button
                  type="button"
                  className={
                    activeTab === "additional-info" ? "active" : ""
                  }
                  onClick={() => handleTabClick("additional-info")}
                >
                  Travel Information
                </button>
              </nav>

              {/* Overview */}
              <section
                id="overview"
                className="holiday-details__overview tab-section"
              >
                <h2>About {holiday.name}</h2>

                <div className="holiday-details__overview-content">
                  <p>{holiday.overview}</p>
                </div>
              </section>

              {/* Itinerary */}
              <div id="itinerary" className="tab-section">
                <DayWiseItinerary
                  itinerary={holiday.itinerary}
                />
              </div>

              {/* Inclusions / Exclusions */}
              <div id="inclusions" className="tab-section">
                <PackageInclusions
                  inclusions={holiday.inclusions}
                  exclusions={holiday.exclusions}
                />
              </div>

              {/* Additional Information */}
              <div id="additional-info" className="tab-section">
                <AdditionalInfo
                  additionalInfo={holiday.additionalInfo}
                />
              </div>

            </div>

            {/* Right Side - Booking */}
            <aside className="holiday-details__right">
              <PackageBookingSidebar
                packageData={holiday}
              />
            </aside>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default HolidayDetails;
