
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import TravelCategories from "../../components/travel-categories/TravelCategories";
import HolidayCard from "../../components/holiday-card/HolidayCard";

import { holidayData } from "../../data/holidayData";

import "./Holidays.scss";

const categories = [
  "All Places",
  "Adventure Parks",
  "Waterfalls",
  "Dams & Lakes",
  "Water Activities",
];

function Holidays() {
  const [activeCategory, setActiveCategory] = useState("All Places");
  const [search, setSearch] = useState("");

  const filteredHolidays = holidayData.filter((holiday) => {
    const matchesCategory =
      activeCategory === "All Places" ||
      holiday.category === activeCategory;

    const searchText = search.toLowerCase();

    const matchesSearch =
      holiday.name.toLowerCase().includes(searchText) ||
      holiday.location.toLowerCase().includes(searchText) ||
      holiday.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <title>Holiday Destinations & Weekend Getaways | GhumnaFirna</title>

      <meta
        name="description"
        content="Explore adventure parks, waterfalls, dams and weekend holiday destinations around Madhya Pradesh with GhumnaFirna."
      />

      <Navbar />

      <div className="mobile-travel-categories">
        <TravelCategories />
      </div>

      <main className="holidays-page">
        <div className="holidays-page__container">

          <section className="holidays-page__hero">
            <div>
              <span className="holidays-page__tag">
                EXPLORE • RELAX • ENJOY
              </span>

              <h1>
                Discover Your Perfect
                <span> Holiday Escape</span>
              </h1>

              <p>
                From exciting adventures to peaceful waterfalls,
                discover beautiful places around Madhya Pradesh.
              </p>
            </div>

            <div className="holidays-page__search">
              <FaSearch />

              <input
                type="search"
                placeholder="Search holiday destinations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </section>

          <section className="holidays-page__list">

            <div className="holidays-page__heading">
              <div>
                <h2>Explore Holiday Places</h2>
                <p>Find the perfect place for your next outing.</p>
              </div>

              <span>{filteredHolidays.length} Places</span>
            </div>

            <div className="holidays-page__filters">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={
                    activeCategory === category ? "active" : ""
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="holidays-page__grid">
              {filteredHolidays.length > 0 ? (
                filteredHolidays.map((holiday) => (
                  <HolidayCard
                    key={holiday.id}
                    holiday={holiday}
                  />
                ))
              ) : (
                <div className="holidays-page__empty">
                  <h3>No destinations found</h3>
                  <p>Try another search or category.</p>

                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All Places");
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Holidays;
