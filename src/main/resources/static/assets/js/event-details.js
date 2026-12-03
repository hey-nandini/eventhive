const params = new URLSearchParams(window.location.search);
const eventId = params.get("id");
const eventSlug = params.get("slug");

const detailContainer = document.getElementById("event-detail-content");

const STATIC_EVENTS = {
    farewell: {
        eventName: "Farewell Party",
        category: "CELEBRATION",
        status: "Upcoming",
        description:
            "A heartfelt send-off evening celebrating the memories, friendships, and achievements of the graduating batch before they step into new beginnings.",
        dateLabel: "18 April 2026",
        timeLabel: "05:30 PM - 09:30 PM",
        venue: "Main Campus Auditorium",
        organizerName: "Student Cultural Council",
        highlights: [
            "Red carpet welcome and memory photo booth",
            "Live acoustic & farewell tribute performances",
            "Title awards, senior speeches, and gala dinner"
        ],
        bannerImage: "/assets/images/events/farewell-banner.svg",
        gallery: [
            {
                src: "/assets/images/events/farewell-banner.svg",
                caption: "Official Event Poster",
                alt: "Farewell Party poster"
            },
            {
                src: "/assets/images/events/gallery-stage.svg",
                caption: "Main Auditorium Stage",
                alt: "Main Auditorium Stage placeholder"
            },
            {
                src: "/assets/images/events/gallery-moments.svg",
                caption: "Evening Highlights & Tributes",
                alt: "Farewell highlights placeholder"
            }
        ]
    },
    christmas: {
        eventName: "Christmas Celebration",
        category: "FESTIVAL",
        status: "Upcoming",
        description:
            "Celebrate the winter season with campus carols, festive tree lighting, Secret Santa exchanges, themed stalls, and warm acoustic performances.",
        dateLabel: "22 December 2026",
        timeLabel: "04:00 PM - 08:30 PM",
        venue: "Central Courtyard & Lawn",
        organizerName: "Campus Festivities Committee",
        highlights: [
            "Christmas tree lighting and carol singing",
            "Secret Santa gift exchange corner",
            "Winter treats, cocoa stalls, and acoustic jam"
        ],
        bannerImage: "/assets/images/events/christmas-banner.svg",
        gallery: [
            {
                src: "/assets/images/events/christmas-banner.svg",
                caption: "Festive Banner Preview",
                alt: "Christmas Celebration banner"
            },
            {
                src: "/assets/images/events/gallery-community.svg",
                caption: "Courtyard Gathering",
                alt: "Campus community gathering placeholder"
            },
            {
                src: "/assets/images/events/gallery-moments.svg",
                caption: "Carols & Secret Santa",
                alt: "Festive moments placeholder"
            }
        ]
    },
    deepotsav: {
        eventName: "Deepotsav",
        category: "CULTURAL",
        status: "Completed",
        description:
            "An illuminated campus evening celebrating traditions, creativity, and togetherness with thousands of diyas, rangoli artistry, and cultural showcases.",
        dateLabel: "30 October 2025",
        timeLabel: "05:00 PM - 09:00 PM",
        venue: "Heritage Quadrangle",
        organizerName: "Fine Arts & Cultural Society",
        highlights: [
            "Campus-wide diya lighting ceremony",
            "Inter-departmental rangoli showcase",
            "Classical music and folk dance performances"
        ],
        bannerImage: "/assets/images/events/deepotsav-banner.svg",
        gallery: [
            {
                src: "/assets/images/events/deepotsav-banner.svg",
                caption: "Deepotsav Poster",
                alt: "Deepotsav banner"
            },
            {
                src: "/assets/images/events/gallery-stage.svg",
                caption: "Cultural Performance Stage",
                alt: "Cultural stage placeholder"
            },
            {
                src: "/assets/images/events/gallery-moments.svg",
                caption: "Diya Lighting & Rangoli",
                alt: "Deepotsav moments placeholder"
            }
        ]
    },
    hackathon: {
        eventName: "Hackathon 2K26",
        category: "TECHNOLOGY",
        status: "Completed",
        description:
            "A high-energy coding and product-building sprint bringing together developers, designers, and problem-solvers to turn bold ideas into working prototypes.",
        dateLabel: "14 February 2026",
        timeLabel: "09:00 AM - 09:00 PM",
        venue: "Innovation Center & Tech Labs",
        organizerName: "ACM & Developer Student Club",
        highlights: [
            "24-hour team prototyping sprint with mentor check-ins",
            "Tracks across AI, Web, Sustainability, and Campus Tech",
            "Live jury demo pitches and winner showcase"
        ],
        bannerImage: "/assets/images/events/hackathon-banner.svg",
        gallery: [
            {
                src: "/assets/images/events/hackathon-banner.svg",
                caption: "Hackathon Theme Banner",
                alt: "Hackathon 2K26 banner"
            },
            {
                src: "/assets/images/events/gallery-community.svg",
                caption: "Team Collaboration Zones",
                alt: "Team collaboration placeholder"
            },
            {
                src: "/assets/images/events/gallery-stage.svg",
                caption: "Final Demo Pitch Stage",
                alt: "Demo pitch stage placeholder"
            }
        ]
    },
    janmashtami: {
        eventName: "Janmashtami Celebration",
        category: "CULTURAL",
        status: "Completed",
        description:
            "Experience the vibrancy of campus traditions through devotional music, classical dance performances, Dahi Handi celebrations, and community festivities.",
        dateLabel: "26 August 2025",
        timeLabel: "04:30 PM - 08:30 PM",
        venue: "Open Air Amphitheatre",
        organizerName: "Cultural Heritage Club",
        highlights: [
            "Traditional Dahi Handi team celebration",
            "Classical flute recital and thematic dance drama",
            "Festive prasad and community gathering"
        ],
        bannerImage: "/assets/images/events/janmashtami-banner.svg",
        gallery: [
            {
                src: "/assets/images/events/janmashtami-banner.svg",
                caption: "Celebration Poster",
                alt: "Janmashtami Celebration banner"
            },
            {
                src: "/assets/images/events/gallery-stage.svg",
                caption: "Amphitheatre Stage",
                alt: "Amphitheatre stage placeholder"
            },
            {
                src: "/assets/images/events/gallery-community.svg",
                caption: "Community Festivities",
                alt: "Campus festivities placeholder"
            }
        ]
    },
    "teachers-day": {
        eventName: "Teachers' Day",
        category: "CELEBRATION",
        status: "Completed",
        description:
            "A special campus tribute dedicated to appreciating our professors and mentors for their guidance, encouragement, and lasting impact.",
        dateLabel: "05 September 2025",
        timeLabel: "11:00 AM - 02:30 PM",
        venue: "Seminar Hall & Main Auditorium",
        organizerName: "Student Representative Council",
        highlights: [
            "Student gratitude speeches and floral felicitation",
            "Fun faculty games and interactive trivia",
            "Musical tribute and appreciation keepsakes"
        ],
        bannerImage: "/assets/images/events/teachers-day-banner.svg",
        gallery: [
            {
                src: "/assets/images/events/teachers-day-banner.svg",
                caption: "Teachers' Day Poster",
                alt: "Teachers' Day banner"
            },
            {
                src: "/assets/images/events/gallery-community.svg",
                caption: "Faculty & Student Gathering",
                alt: "Faculty and student gathering placeholder"
            },
            {
                src: "/assets/images/events/gallery-moments.svg",
                caption: "Appreciation Moments",
                alt: "Appreciation moments placeholder"
            }
        ]
    }
};

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
}

function getFallbackImagesForCategory(category) {
    const normalized = (category || "").toLowerCase();
    let banner = "/assets/images/events/farewell-banner.svg";

    if (normalized.includes("tech")) {
        banner = "/assets/images/events/hackathon-banner.svg";
    } else if (normalized.includes("cultural")) {
        banner = "/assets/images/events/deepotsav-banner.svg";
    } else if (normalized.includes("festival")) {
        banner = "/assets/images/events/christmas-banner.svg";
    }

    return {
        bannerImage: banner,
        gallery: [
            {
                src: banner,
                caption: "Event Poster",
                alt: "Event poster placeholder"
            },
            {
                src: "/assets/images/events/gallery-stage.svg",
                caption: "Stage & Venue",
                alt: "Stage and venue placeholder"
            },
            {
                src: "/assets/images/events/gallery-moments.svg",
                caption: "Campus Highlights",
                alt: "Campus highlights placeholder"
            }
        ]
    };
}

function renderEventDetails(eventData) {
    document.title = `${eventData.eventName} | EventHive`;

    const galleryItems = eventData.gallery || [];
    const highlights = eventData.highlights || [];

    const highlightsHtml = highlights.length
        ? `
            <div class="detail-item detail-item-full">
                <strong>Event Highlights</strong>
                <ul class="event-highlights-list">
                    ${highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                </ul>
            </div>
        `
        : "";

    const galleryHtml = galleryItems.length
        ? `
            <section class="event-gallery-section" aria-label="Event placeholder images">
                <div class="event-gallery-header">
                    <h2>Event Preview Gallery</h2>
                    <span>Click any placeholder image to preview</span>
                </div>
                <div class="event-gallery-grid">
                    ${galleryItems
                        .map(
                            (img, index) => `
                        <button
                            type="button"
                            class="gallery-thumb ${index === 0 ? "active" : ""}"
                            data-preview-src="${escapeHtml(img.src)}"
                            data-preview-alt="${escapeHtml(img.alt || eventData.eventName)}"
                        >
                            <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || eventData.eventName)}">
                            <span class="gallery-caption">${escapeHtml(img.caption || `Preview ${index + 1}`)}</span>
                        </button>
                    `
                        )
                        .join("")}
                </div>
            </section>
        `
        : "";

    detailContainer.innerHTML = `
        <article class="event-detail-card">

            <div class="event-detail-hero">
                <img
                    id="eventHeroPreview"
                    class="event-detail-banner"
                    src="${escapeHtml(eventData.bannerImage)}"
                    alt="${escapeHtml(eventData.eventName)} preview banner"
                >
            </div>

            <div class="event-detail-heading">
                <div class="event-detail-badges">
                    <span class="event-category">${escapeHtml(eventData.category)}</span>
                    <span class="event-status">${escapeHtml(eventData.status)}</span>
                </div>

                <h1>${escapeHtml(eventData.eventName)}</h1>
            </div>

            <div class="event-detail-info">
                <div class="detail-item detail-item-full">
                    <strong>About the Event</strong>
                    <p>${escapeHtml(eventData.description)}</p>
                </div>

                <div class="detail-item">
                    <strong>Date</strong>
                    <p>${escapeHtml(eventData.dateLabel)}</p>
                </div>

                <div class="detail-item">
                    <strong>Time</strong>
                    <p>${escapeHtml(eventData.timeLabel)}</p>
                </div>

                <div class="detail-item">
                    <strong>Venue</strong>
                    <p>${escapeHtml(eventData.venue)}</p>
                </div>

                <div class="detail-item">
                    <strong>Organized By</strong>
                    <p>${escapeHtml(eventData.organizerName)}</p>
                </div>

                ${highlightsHtml}
            </div>

            ${galleryHtml}

            <div class="event-detail-actions">
                <a href="events.html" class="event-link">
                    ← Back to Explore Events
                </a>
            </div>

        </article>
    `;

    const heroPreview = document.getElementById("eventHeroPreview");
    const thumbs = detailContainer.querySelectorAll(".gallery-thumb");

    thumbs.forEach((thumb) => {
        thumb.addEventListener("click", () => {
            const nextSrc = thumb.getAttribute("data-preview-src");
            const nextAlt = thumb.getAttribute("data-preview-alt");
            if (heroPreview && nextSrc) {
                heroPreview.src = nextSrc;
                heroPreview.alt = nextAlt || eventData.eventName;
            }
            thumbs.forEach((item) => item.classList.remove("active"));
            thumb.classList.add("active");
        });
    });
}

function renderNotFound(message) {
    detailContainer.innerHTML = `
        <div class="event-detail-card">
            <h2>${escapeHtml(message)}</h2>
            <p class="not-found-text">Please select an event from the Explore Events page to view its details.</p>
            <a href="events.html" class="event-link">← Back to Explore Events</a>
        </div>
    `;
}

async function loadEventDetails() {
    if (eventSlug) {
        const staticEvent = STATIC_EVENTS[eventSlug.toLowerCase()];
        if (!staticEvent) {
            renderNotFound("Event not found.");
            return;
        }
        renderEventDetails(staticEvent);
        return;
    }

    if (!eventId) {
        renderNotFound("Event not found.");
        return;
    }

    try {
        const response = await fetch(`/api/events/${encodeURIComponent(eventId)}`);

        if (!response.ok) {
            throw new Error("Event not found");
        }

        const event = await response.json();

        const startDate = new Date(event.startDateTime);
        const endDate = new Date(event.endDateTime);

        const formatDate = (date) =>
            date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        const formatTime = (date) =>
            date.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit"
            });

        const fallback = getFallbackImagesForCategory(event.category);

        renderEventDetails({
            eventName: event.eventName || "Campus Event",
            category: event.category || "EVENT",
            status: event.status || "Upcoming",
            description: event.description || "No description provided.",
            dateLabel: Number.isNaN(startDate.getTime()) ? "TBA" : formatDate(startDate),
            timeLabel:
                Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())
                    ? "TBA"
                    : `${formatTime(startDate)} - ${formatTime(endDate)}`,
            venue: event.venue || "Campus Venue",
            organizerName: event.organizerName || "EventHive Team",
            highlights: [],
            bannerImage: event.imageUrl || fallback.bannerImage,
            gallery: fallback.gallery
        });
    } catch (error) {
        console.error(error);
        renderNotFound("Unable to load event details.");
    }
}

loadEventDetails();
