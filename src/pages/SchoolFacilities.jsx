import { useEffect, useState } from 'react';
import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  facilities,
  categories,
  collegeCategories,
  mapReferences,
  officialFacilitiesUrl,
} from '../data/campusFacilities.js';

const categoryColors = {
  'Sports and Recreation': 'sports',
  'Learning and Academic Resources': 'learning',
  'Student Welfare and Accommodation': 'welfare',
  'Administrative and Technical Services': 'admin',
};

const collegeColors = {
  'College of Science and Mathematics (CSM)': 'csm',
  'College of Humanities and Social Sciences (CHSS)': 'chss',
  'School of Management (SOM)': 'som',
  'School of Medicine (SoMed)': 'somed',
};

const typeColors = {
  campus: 'campus',
  college: 'college',
  housing: 'housing',
};

const hasCoordinates = (facility) => Array.isArray(facility.coordinates) && facility.coordinates.length === 2;

function MapViewport({ visibleFacilities, selectedFacility }) {
  const map = useMap();

  useEffect(() => {
    const points = selectedFacility && hasCoordinates(selectedFacility)
      ? [selectedFacility]
      : visibleFacilities.filter(hasCoordinates);

    if (points.length === 1) {
      map.setView(points[0].coordinates, 16, { animate: true });
    } else if (points.length > 1) {
      map.fitBounds(points.map((facility) => facility.coordinates), {
        padding: [36, 36],
        maxZoom: 16,
        animate: true,
      });
    }
  }, [map, visibleFacilities, selectedFacility]);

  return null;
}

function createFacilityIcon(group, isSelected) {
  const color = categoryColors[group.facilities[0].category] ||
    collegeColors[group.facilities[0].college] ||
    typeColors[group.facilities[0].type] ||
    'campus';
  const isCluster = group.facilities.length > 1;
  const markerNumbers = group.facilities
    .map((item) => facilities.findIndex(({ id }) => id === item.id) + 1)
    .join('·');
  return L.divIcon({
    className: 'campus-marker-shell',
    html: `<span class="campus-marker campus-marker--${color}${isCluster ? ' campus-marker--cluster' : ''}${isSelected ? ' is-selected' : ''}"><span>${markerNumbers}</span></span>`,
    iconSize: isCluster ? [46, 50] : [38, 44],
    iconAnchor: isCluster ? [23, 46] : [19, 40],
    popupAnchor: [0, -38],
  });
}

function distanceInMeters(first, second) {
  const latitude = (first[0] + second[0]) / 2;
  const northSouth = (first[0] - second[0]) * 111_320;
  const eastWest = (first[1] - second[1]) * 111_320 * Math.cos((latitude * Math.PI) / 180);
  return Math.hypot(northSouth, eastWest);
}

function groupNearbyFacilities(mappedFacilities, radiusMeters = 20) {
  const groups = [];
  mappedFacilities.forEach((facility) => {
    const nearbyGroup = groups.find((group) => distanceInMeters(group.coordinates, facility.coordinates) < radiusMeters);
    if (nearbyGroup) {
      nearbyGroup.facilities.push(facility);
    } else {
      groups.push({
        id: facility.id,
        coordinates: facility.coordinates,
        facilities: [facility],
      });
    }
  });
  return groups;
}

function CampusMap({ visibleFacilities, selectedFacility, onSelect }) {
  const mappedFacilities = visibleFacilities.filter(hasCoordinates);
  const markerGroups = groupNearbyFacilities(mappedFacilities, selectedFacility ? 20 : 250);

  return (
    <div className="campus-map" aria-label="Interactive map of UP Mindanao facilities">
      <MapContainer
        center={[7.0845, 125.4805]}
        zoom={14}
        scrollWheelZoom={false}
        className="campus-map__canvas"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapViewport visibleFacilities={visibleFacilities} selectedFacility={selectedFacility} />
        {markerGroups.map((group) => {
          const firstFacility = group.facilities[0];
          const isSelected = group.facilities.some(({ id }) => id === selectedFacility?.id);
          return (
            <Marker
              key={group.id}
              position={group.coordinates}
              icon={createFacilityIcon(group, isSelected)}
              title={group.facilities.map(({ name }) => name).join(', ')}
              eventHandlers={{ click: () => onSelect(firstFacility.id) }}
            >
              <Popup>
                {group.facilities.map((facility) => {
                  const index = facilities.findIndex(({ id }) => id === facility.id);
                  return (
                    <div key={facility.id} className="map-popup">
                      <strong>{index + 1}. {facility.name}</strong>
                      {facility.college && <p className="map-popup__college">{facility.college}</p>}
                      <p>{facility.mapLabel}</p>
                      <a href={facility.source} target="_blank" rel="noreferrer">Official facility details ↗</a>
                    </div>
                  );
                })}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
      <div className="campus-map__credit">
        <span>{mappedFacilities.length} of {visibleFacilities.length} listed facilities have a public map match</span>
        <a href="https://www.openstreetmap.org" target="_blank" rel="noreferrer">View map data</a>
      </div>
    </div>
  );
}

function FacilityCard({ facility, index, isSelected, onSelect }) {
  const isCollege = facility.type === 'college';
  const isHousing = facility.type === 'housing';
  const cardColor = isCollege
    ? collegeColors[facility.college] || categoryColors[facility.category]
    : categoryColors[facility.category] || typeColors[facility.type];

  return (
    <article
      className={`campus-facility-card${isSelected ? ' is-selected' : ''} campus-facility-card--${facility.type}`}
      style={{ borderTopColor: `var(--${cardColor})` }}
    >
      <div className="campus-facility-card__image-wrapper">
        <img
          className="campus-facility-card__image"
          src={facility.image}
          alt=""
          loading="lazy"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x200/7b1113/fff?text=UP+Mindanao'; }}
        />
        <div className="campus-facility-card__badges">
          <span className={`campus-category-dot campus-category-dot--${cardColor}`} />
          {isCollege && <span className="campus-type-badge campus-type-badge--college">{facility.college}</span>}
          {isHousing && <span className="campus-type-badge campus-type-badge--housing">Student Housing</span>}
          {!isCollege && !isHousing && <span className="campus-type-badge campus-type-badge--campus">Shared Facility</span>}
        </div>
      </div>
      <div className="campus-facility-card__body">
        <div className="campus-facility-card__meta">
          <span>{facility.category}</span>
          <span className="campus-facility-card__number">#{index + 1}</span>
        </div>
        <h3>{facility.name}</h3>
        <p>{facility.description}</p>

        {facility.features && facility.features.length > 0 && (
          <div className="campus-facility-card__features">
            <h4>Key Features</h4>
            <ul>
              {facility.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {facility.programs && facility.programs.length > 0 && (
          <div className="campus-facility-card__programs">
            <h4>Academic Programs</h4>
            <ul>
              {facility.programs.map((program, i) => (
                <li key={i}>{program}</li>
              ))}
            </ul>
          </div>
        )}

        {facility.housingInfo && (
          <div className="campus-facility-card__housing-info">
            <h4>Housing Information</h4>
            <dl>
              {Object.entries(facility.housingInfo).map(([key, value]) => (
                <div key={key} className="housing-info-row">
                  <dt>{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {hasCoordinates(facility) ? (
          <p className="campus-facility-card__location">
            <span aria-hidden="true">📍</span> {facility.mapLabel}
          </p>
        ) : (
          <p className="campus-facility-card__location campus-facility-card__location--unknown">
            Exact building/room not identified in the public directory.
          </p>
        )}

        {facility.contact && (
          <div className="campus-facility-card__contact">
            <h4>Contact</h4>
            {facility.contact.phone && (
              <a href={`tel:${facility.contact.phone.replace(/[^\d+]/g, '')}`} className="contact-item">
                <span aria-hidden="true">📞</span> {facility.contact.phone}
              </a>
            )}
            {facility.contact.email && (
              <a href={`mailto:${facility.contact.email}`} className="contact-item">
                <span aria-hidden="true">✉️</span> {facility.contact.email}
              </a>
            )}
            {facility.contact.website && (
              <a href={facility.contact.website} target="_blank" rel="noreferrer" className="contact-item">
                <span aria-hidden="true">🌐</span> Website
              </a>
            )}
            {facility.contact.facebook && (
              <a href={facility.contact.facebook} target="_blank" rel="noreferrer" className="contact-item">
                <span aria-hidden="true">📘</span> Facebook
              </a>
            )}
          </div>
        )}

        <div className="campus-facility-card__actions">
          {hasCoordinates(facility) && (
            <button type="button" className="campus-text-button" onClick={() => onSelect(facility.id)}>
              Show on map
            </button>
          )}
          <a href={facility.source} target="_blank" rel="noreferrer" className="campus-text-button campus-text-button--outline">
            Official details ↗
          </a>
        </div>
      </div>
    </article>
  );
}

function MapReferencesSection() {
  return (
    <section className="campus-map-references" aria-labelledby="map-refs-title">
      <h2 id="map-refs-title">🗺️ Campus Maps & Navigation</h2>
      <div className="map-references__grid">
        <a href={mapReferences.officialCampusMap} target="_blank" rel="noreferrer" className="map-reference-card">
          <span className="map-reference-card__icon">📍</span>
          <div>
            <strong>Official UP Mindanao Campus Map</strong>
            <small>Interactive campus directory & navigation</small>
          </div>
        </a>
        <a href={mapReferences.sportsComplexMap} target="_blank" rel="noreferrer" className="map-reference-card">
          <span className="map-reference-card__icon">🏟️</span>
          <div>
            <strong>Davao City–UP Sports Complex Map</strong>
            <small>Location & layout on Mapcarta</small>
          </div>
        </a>
        <a href={mapReferences.culturalCenterMap} target="_blank" rel="noreferrer" className="map-reference-card">
          <span className="map-reference-card__icon">🎭</span>
          <div>
            <strong>UP Mindanao Studies & Cultural Center</strong>
            <small>Mapcarta location</small>
          </div>
        </a>
        <a href={mapReferences.upSystemMaps} target="_blank" rel="noreferrer" className="map-reference-card">
          <span className="map-reference-card__icon">🗺️</span>
          <div>
            <strong>UP System Campus Maps</strong>
            <small>All UP campus maps directory</small>
          </div>
        </a>
      </div>
    </section>
  );
}

export default function SchoolFacilities() {
  const [activeTab, setActiveTab] = useState('all');
  const [activeCategory, setActiveCategory] = useState('All facilities');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const tabs = [
    { id: 'all', label: 'All Facilities', count: facilities.length },
    { id: 'campus', label: 'Shared Facilities', count: facilities.filter(f => f.type === 'campus').length },
    { id: 'college', label: 'Schools & Colleges', count: facilities.filter(f => f.type === 'college').length },
    { id: 'housing', label: 'Student Housing', count: facilities.filter(f => f.type === 'housing').length },
  ];

  let filteredFacilities = facilities;

  if (activeTab !== 'all') {
    filteredFacilities = filteredFacilities.filter(f => f.type === activeTab);
  }

  if (activeCategory !== 'All facilities') {
    filteredFacilities = filteredFacilities.filter(f => f.category === activeCategory || f.college === activeCategory);
  }

  const query = search.trim().toLowerCase();
  if (query) {
    filteredFacilities = filteredFacilities.filter((facility) =>
      `${facility.name} ${facility.description} ${facility.category || ''} ${facility.college || ''} ${facility.features?.join(' ') || ''}`.toLowerCase().includes(query)
    );
  }

  const selectedFacility = facilities.find(({ id }) => id === selectedId);

  const currentCategories = activeTab === 'college' ? collegeCategories : categories;
  const filters = ['All facilities', ...currentCategories];

  return (
    <section className="campus-page">
      <header className="campus-page__hero">
        <div className="campus-page__hero-content">
          <div className="campus-page__hero-text">
            <span className="campus-page__eyebrow">UP MINDANAO · MINTAL, DAVAO CITY</span>
            <h1 id="school-facilities-title" tabIndex="-1">School Facilities</h1>
            <p>Explore academic buildings, shared facilities, sports and recreation, and student housing across UP Mindanao.</p>
            <div className="campus-page__hero-stats">
              <div className="stat">
                <strong>{facilities.length}</strong>
                <span>Total Facilities</span>
              </div>
              <div className="stat">
                <strong>{collegeCategories.length}</strong>
                <span>Colleges & Schools</span>
              </div>
              <div className="stat">
                <strong>{facilities.filter(f => f.type === 'housing').length}</strong>
                <span>Housing Options</span>
              </div>
              <div className="stat">
                <strong>{facilities.filter(hasCoordinates).length}</strong>
                <span>Mapped Locations</span>
              </div>
            </div>
          </div>
          <div className="campus-page__hero-visual">
            <CampusMap
              visibleFacilities={facilities}
              selectedFacility={selectedFacility}
              onSelect={setSelectedId}
            />
            <p className="campus-map-disclaimer">
              Map pins are approximate OpenStreetMap building matches, not official room-level locations.
            </p>
          </div>
        </div>
        <a className="campus-page__official-link" href={officialFacilitiesUrl} target="_blank" rel="noreferrer">
          Official UP Mindanao Facilities Directory <span aria-hidden="true">↗</span>
        </a>
      </header>

      <nav className="campus-tabs" role="tablist" aria-label="Facility categories">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            className={`campus-tab${activeTab === tab.id ? ' is-active' : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              setSelectedId(null);
              setActiveCategory('All facilities');
            }}
          >
            <span>{tab.label}</span>
            <span className="campus-tab__count">{tab.count}</span>
          </button>
        ))}
      </nav>

      <div className="campus-toolbar">
        <label className="campus-search" htmlFor="facility-search">
          <span className="visually-hidden">Search facilities</span>
          <span aria-hidden="true">🔍</span>
          <input
            id="facility-search"
            type="search"
            placeholder="Search by name, feature, program, or category..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setSelectedId(null);
            }}
          />
        </label>

        <div className="campus-filters" role="group" aria-label="Filter facilities by category">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeCategory === filter ? 'is-active' : ''}
              aria-pressed={activeCategory === filter}
              onClick={() => {
                setActiveCategory(filter);
                setSelectedId(null);
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="campus-tab-panels">
        <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`} className="campus-tab-panel">
          {activeTab === 'college' && (
            <div className="college-groups">
              {collegeCategories.map((college) => {
                const collegeFacilities = filteredFacilities.filter(f => f.college === college);
                if (collegeFacilities.length === 0) return null;
                return (
                  <section key={college} className="college-section" aria-labelledby={`${college}-title`}>
                    <h2 id={`${college}-title`} className="college-section__title">
                      <span className={`campus-category-dot campus-category-dot--${collegeColors[college]}`} />
                      {college}
                      <span className="college-section__count">{collegeFacilities.length} facilit{collegeFacilities.length === 1 ? 'y' : 'ies'}</span>
                    </h2>
                    <div className="campus-facility-grid">
                      {collegeFacilities.map((facility) => (
                        <FacilityCard
                          key={facility.id}
                          facility={facility}
                          index={facilities.findIndex(({ id }) => id === facility.id)}
                          isSelected={facility.id === selectedId}
                          onSelect={setSelectedId}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {activeTab !== 'college' && (
            <>
              {filteredFacilities.length > 0 ? (
                <div className="campus-facility-grid">
                  {filteredFacilities.map((facility) => (
                    <FacilityCard
                      key={facility.id}
                      facility={facility}
                      index={facilities.findIndex(({ id }) => id === facility.id)}
                      isSelected={facility.id === selectedId}
                      onSelect={setSelectedId}
                    />
                  ))}
                </div>
              ) : (
                <p className="campus-no-results">
                  No facilities match that search. Try another name, category, or clear the filter.
                </p>
              )}
            </>
          )}

          <MapReferencesSection />
        </div>
      </div>

      {/* ===== FOOTER SOURCES ===== */}
      <footer className="campus-sources">
        <span>Sources</span>
        <a href={officialFacilitiesUrl} target="_blank" rel="noreferrer">UP Mindanao Facilities Directory (DBSES)</a>
        <span aria-hidden="true">·</span>
        <a href="https://dbses.upmin.edu.ph/" target="_blank" rel="noreferrer">DBSES Official Site</a>
        <span aria-hidden="true">·</span>
        <a href="https://som.upmin.edu.ph/" target="_blank" rel="noreferrer">School of Management</a>
        <span aria-hidden="true">·</span>
        <a href="https://upmin-dmpcs.up.edu.ph/" target="_blank" rel="noreferrer">CSM - DMPCS</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.facebook.com/chss.upmin/" target="_blank" rel="noreferrer">CHSS Facebook</a>
        <span aria-hidden="true">·</span>
        <a href="https://upmin.edu.ph/up-mindanao-school-of-medicine-now-open-for-applications/" target="_blank" rel="noreferrer">School of Medicine</a>
        <span aria-hidden="true">·</span>
        <a href="https://upmin-ovca.up.edu.ph/" target="_blank" rel="noreferrer">OVCA Offices</a>
        <span aria-hidden="true">·</span>
        <a href="https://sites.google.com/up.edu.ph/orupmindanao/home" target="_blank" rel="noreferrer">Office of Research (CARIM)</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap Contributors</a>
        <span aria-hidden="true">·</span>
        <a href="https://en.wikipedia.org/wiki/Davao_City%E2%80%93UP_Sports_Complex" target="_blank" rel="noreferrer">Sports Complex (Wikipedia)</a>
        <span aria-hidden="true">·</span>
        <a href="https://up.edu.ph/up-mindanao-breaks-ground-for-new-facilities-unveils-dc-up-sports-complex-training-gym/" target="_blank" rel="noreferrer">UP System News (Groundbreaking)</a>
      </footer>
    </section>
  );
}