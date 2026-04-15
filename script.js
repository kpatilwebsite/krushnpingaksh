// ========================================
// INTRO SPLASH
// ========================================
(function() {
  var splash = document.getElementById("splash");
  if (!splash) return;

  // Only show splash on fresh session or full page reload
  var navType = performance.navigation ? performance.navigation.type : null;
  var navEntries = performance.getEntriesByType && performance.getEntriesByType('navigation');
  var isReload = (navType === 1) || (navEntries && navEntries.length && navEntries[0].type === 'reload');
  var hasSeenSplash = sessionStorage.getItem('kp_splash_seen');

  if (hasSeenSplash && !isReload) {
    // Skip splash — user navigated back from another page
    splash.classList.add("done");
    return;
  }

  // Show splash
  sessionStorage.setItem('kp_splash_seen', '1');
  document.body.classList.add("splash-active");
  setTimeout(function() {
    splash.classList.add("fade-out");
    document.body.classList.remove("splash-active");
  }, 2200);
  setTimeout(function() { splash.classList.add("done"); }, 2900);
})();


// ========================================
// LANGUAGE SWITCHER
// ========================================
var translations = {
  en: {
    nav_home: "Home", nav_about: "About", nav_venues: "Venues",
    nav_gallery: "Gallery", nav_contact: "Contact",
    hero_title: "A Royal Destination for Every Celebration",
    hero_explore: "Explore Venues", hero_enquire: "Enquire Now",
    about_title: "About Us", about_sub: "Destination Weddings Redefined!",
    about_p1: "At <strong>Krushnpingaksh</strong>, we curate extraordinary destination weddings amidst the serene grandeur of the hills. Our regal Wadas, opulent lawns, and majestic palaces blend timeless tradition with refined sophistication.",
    about_p2: "Every celebration here is a tribute to elegance, heritage, and heartfelt moments. We transform your dreams into a celebration beyond imagination.",
    about_btn: "Read Full Story",
    trust_1: "Premium Venues", trust_2: "Trusted by Families", trust_3: "Scenic Locations",
    parallax_title: "A Dreamy Beginning",
    venues_heading: "Our Royal Wedding Venues",
    venue_hills_title: "Destination Wedding", venue_hills_desc: "Hilltop royal venues crafted for magical destination weddings.",
    venue_wada_title: "Wada", venue_wada_desc: "Celebrate traditions in a heritage Wada, an authentic Maharashtrian experience.",
    venue_palace_title: "Palace", venue_palace_desc: "Experience grandeur with our majestic palace, perfect for royal receptions.",
    venue_lawns_title: "Premium Lawns", venue_lawns_desc: "Open-air lawns for sangeet, haldi, and grand wedding events under the stars.",
    insta_heading: "More Moments from Our Celebrations",
    insta_follow: "Follow our journey on Instagram",
    gallery_btn: "View Full Gallery",
    events_title: "Celebrate Life's Grandest Moments",
    events_sub: "Beyond weddings, <strong>Krushnpingaksh</strong> is the chosen destination for life's most cherished occasions.",
    event_1: "Engagement Ceremonies", event_2: "Receptions", event_3: "Social &amp; Cultural Gatherings",
    policies_heading: "Our Values",
    policy_1: "Pure Veg Venue", policy_1_desc: "All food served at our venues is purely vegetarian.",
    policy_2: "No Alcohol", policy_2_desc: "We maintain a strict no-alcohol policy across all events.",
    policy_3: "Structured Booking", policy_3_desc: "Transparent and organized booking process for every event.",
    policies_btn: "View All Policies", policies_btn_footer: "Policies",
    contact_title: "Contact Us", contact_sub: "Reach out to us or find our venue locations",
    form_title: "Quick Enquiry", form_name: "Name *", form_phone: "Phone *",
    form_event: "Event Type *", form_guests: "Number of Guests *",
    form_theme: "Theme (Optional)", form_submit: "Send Enquiry",
    social_heading: "Stay Connected",
    social_sub: "Follow us for unforgettable wedding moments, decor inspirations, and client stories.",
    footer_tagline: "Destination Weddings &bull; Lawns &bull; Wadas &bull; Palaces",
    map_tab_premium: "Premium", map_tab_palace: "Palace",
    // About page
    ap_hero_title: "About Krushnpingaksh", ap_hero_sub: "Our Story, Our Legacy",
    ap_heading: "Destination Weddings Redefined",
    ap_p1: "At <strong>Krushnpingaksh</strong>, we are dedicated to curating extraordinary destination weddings amidst the serene grandeur of the hills near Rajgurunagar, Pune. Our distinguished venues featuring regal Wadas, opulent lawns, and majestic palaces are designed to blend timeless tradition with refined sophistication.",
    ap_p2: "Every celebration at Krushnpingaksh is a tribute to elegance, heritage, and heartfelt moments. Whether you envision an intimate gathering under starlit skies or a grand ceremony atop a hill, we offer a setting as timeless and remarkable as your journey together.",
    ap_p3: "Our team of experienced event coordinators works closely with each family to understand their vision and bring it to life with meticulous attention to detail. From the first consultation to the final farewell, we ensure that every element of your celebration reflects your unique story.",
    ap_p4: "We believe that the venue sets the tone for the entire celebration. That is why each of our properties has been carefully designed to offer a distinct experience while maintaining the warmth, grandeur, and cultural richness that define Krushnpingaksh.",
    ap_why_heading: "Why Choose Us",
    ap_feat1_title: "Premium Venues", ap_feat1_desc: "Four distinct venue types designed for every scale of celebration.",
    ap_feat2_title: "Scenic Location", ap_feat2_desc: "Nestled in the hills near Rajgurunagar, surrounded by natural beauty.",
    ap_feat3_title: "Family Trust", ap_feat3_desc: "Hundreds of families have celebrated their most cherished moments with us.",
    ap_feat4_title: "Pure Veg &amp; No Alcohol", ap_feat4_desc: "A wholesome, family-friendly environment for all celebrations.",
    ap_cta: "Get in Touch",
    // Venues page
    vp_hero_title: "Our Venues", vp_hero_sub: "Choose Your Perfect Celebration Setting",
    vc_palace_desc: "Experience grandeur with our majestic palace, perfect for royal receptions and regal memories. Capacity: up to 1200 guests.",
    vc_wada_desc: "Celebrate traditions in a heritage Wada, an authentic Maharashtrian architectural experience. Capacity: up to 500 guests.",
    vc_lawns_desc: "Open-air lawns for sangeet, haldi, and grand wedding events under the stars. Capacity: up to 1500 guests.",
    vc_hills_desc: "Hilltop royal venues crafted for magical destination weddings amidst nature. Capacity: up to 800 guests.",
    // Gallery page
    gp_hero_title: "Gallery", gp_hero_sub: "Moments That Last Forever",
    gp_heading: "Our Venues &amp; Celebrations",
    gp_insta_heading: "From Our Instagram", gp_insta_follow: "Follow our journey on Instagram",
    gm_pill: "Curated Visual Journal",
    gm_stat1: "Distinct Venue Styles",
    gm_stat2: "Guest Capacity Events",
    gm_stat3: "Premium In-House Experience",
    gm_heading: "Celebrations Across Every Setting",
    gm_lead: "A curated look at Krushnpingaksh venues, grand wedding settings, heritage-inspired details, and premium event atmospheres across our Wada, Palace, Hills, and Premium Lawns spaces.",
    gr_heading: "Google Reviews",
    gr_kicker: "Google Maps Rating",
    gr_meta1: "Krushnpingaksh Premium Lawns is listed as a wedding venue on Google Maps. Guests can review the venue directly through the official Maps listing.",
    gr_meta2: "Use Google Maps to view the latest guest reviews, directions, and venue photos from the official business profile.",
    gr_btn_maps: "View on Google Maps",
    gr_btn_read: "Read Reviews",
    gr_profile: "Business Profile",
    gr_label_category: "Venue Category",
    gr_val_category: "Wedding venue",
    gr_label_location: "Location",
    gr_label_hours: "Business Hours",
    gr_val_hours: "Google Maps currently displays the listing as open 24 hours.",
    hr_heading: "Guest Reviews on Google",
    hr_sub: "See what families and guests say after celebrating at Krushnpingaksh venues.",
    hr_caption: "Based on Google Maps reviews for Krushnpingaksh venues.",
    hr_quote1_title: "\"Beautiful ambience and smooth management\"",
    hr_quote1_body: "Guests consistently appreciate the scale, cleanliness, and event flow for weddings and receptions.",
    hr_quote2_title: "\"Spacious venue with elegant setup\"",
    hr_quote2_body: "Review highlights often mention decor quality, parking convenience, and supportive staff.",
    hr_btn_maps: "Open Google Maps",
    hr_btn_reviews: "Read More Reviews",
    hp_contact_kicker: "Event Planning Assistance",
    hp_contact_title: "Plan Your Event With Us",
    hp_contact_intro: "Connect with our team to discuss the right venue, guest capacity, and celebration format for weddings, receptions, social gatherings, and family events.",
    hp_contact_plan: "Plan your Event",
    hp_contact_touch: "Get in Touch",
    hp_preview_name: "Name",
    hp_preview_phone: "Phone",
    hp_preview_note: "Share your event type and guest count on our Contact Us page to check availability and receive a tailored response.",
    hp_preview_cta: "Check Availability",
    vp_intro_kicker: "Venue Selection",
    vp_intro_heading: "Choose the setting that fits your guest count and celebration style.",
    vp_intro_copy: "From expansive premium lawns to a heritage-inspired wada and a hilltop celebration space, each venue at Krushnpingaksh offers a different atmosphere while keeping the same premium event experience.",
    vp_tag_royal: "Royal Venue",
    vp_tag_heritage: "Heritage Venue",
    vp_tag_premium: "Premium Venue",
    vp_tag_signature: "Signature Venue",
    vp_fact_palace_1: "Seating 1000-1500",
    vp_fact_palace_2: "Floating 1500",
    vp_fact_palace_3: "Grand Celebrations",
    vp_fact_wada_1: "Seating 300",
    vp_fact_wada_2: "Floating 450",
    vp_fact_wada_3: "Intimate Functions",
    vp_fact_lawns_1: "Seating 1000-1500",
    vp_fact_lawns_2: "Floating 1500",
    vp_fact_lawns_3: "Open-Air Format",
    vp_fact_hills_1: "Seating 500",
    vp_fact_hills_2: "Floating 700",
    vp_fact_hills_3: "Hilltop Setting",
    vp_cta_heading: "Need help choosing the right venue?",
    vp_cta_copy: "Share your event type, expected guest count, and preferred celebration format. Our team will help you shortlist the venue that fits best.",
    vp_cta_hours: "Office hours available on contact page",
    vp_cta_plan: "Plan your Event",
    vp_cta_check: "Check Availability",
    // Contact page
    cp_locations: "Our Locations",
    cp_hero_sub: "Reach our team for venue visits, event planning, and date availability across all Krushnpingaksh spaces.",
    cp_consultation_kicker: "Event Consultation",
    cp_consultation_title: "Plan Your Celebration With Clarity",
    cp_consultation_intro: "Share the event type and guest count, and we will help you shortlist the right venue for weddings, engagements, receptions, family events, and social gatherings.",
    cp_action_plan: "Plan your Event",
    cp_action_whatsapp: "WhatsApp us directly",
    cp_action_touch: "Get in Touch",
    cp_action_calltime: "Call between 9am and 6pm",
    cp_label_phone: "Phone",
    cp_label_email: "Email",
    cp_label_address: "Address",
    cp_label_timings: "Office Timings",
    cp_label_instagram: "Instagram",
    cp_label_maps: "Google Maps",
    cp_view_map: "View Location Map",
    cp_form_name: "Name",
    cp_form_phone: "Contact Number",
    cp_form_email: "Email",
    cp_form_event: "Type of event",
    cp_form_guests: "Number of Guests",
    cp_form_theme: "Theme / decor preference",
    cp_form_message: "Additional details",
    cp_form_submit: "Check Availability",
    cp_form_success: "Thank you. Our team will contact you soon.",
    // Policies page
    pp_hero_title: "Our Policies", pp_hero_sub: "Transparent, Fair &amp; Structured",
    pp_booking_title: "Booking &amp; Reservation",
    pp_b1: "Venue booking is confirmed only after receipt of the advance payment and signed agreement.",
    pp_b2: "A minimum booking advance of 50% is required to confirm the date.",
    pp_b3: "Booking dates are non-transferable to other parties without prior written consent.",
    pp_b4: "Tentative holds on dates expire after 7 days without advance payment.",
    pp_b5: "All bookings are subject to availability on a first-come, first-served basis.",
    pp_payment_title: "Payment Terms",
    pp_pay1: "The remaining balance must be cleared at least 15 days before the event date.",
    pp_pay2: "Payments can be made via bank transfer, UPI, or cheque.",
    pp_pay3: "Any additional services or changes requested after booking will be billed separately.",
    pp_pay4: "GST and applicable taxes will be charged as per government norms.",
    pp_rules_title: "Venue Rules &amp; Guidelines",
    pp_r1: "Krushnpingaksh is a strictly <strong>Pure Vegetarian</strong> venue. Non-vegetarian food is not permitted.",
    pp_r2: "<strong>No alcohol</strong> is permitted on any of our premises.",
    pp_r3: "Use of firecrackers or loud pyrotechnics is not allowed.",
    pp_r4: "The venue must be vacated by the agreed time. Overtime charges may apply.",
    pp_r5: "Guests are responsible for any damage to venue property during the event.",
    pp_r6: "External caterers are not permitted. In-house catering services are available.",
    pp_r7: "Music and DJ systems must comply with local sound regulations and timing restrictions.",
    pp_cancel_title: "Cancellation Policy",
    pp_c1: "Cancellations made 60+ days before the event: 70% refund of advance.",
    pp_c2: "Cancellations made 30-60 days before: 40% refund of advance.",
    pp_c3: "Cancellations made within 30 days: No refund.",
    pp_c4: "Date changes are subject to availability and may incur a rescheduling fee.",
    pp_cta: "Have Questions? Contact Us"
  },
  mr: {
    nav_home: "\u0939\u094b\u092e", nav_about: "\u0906\u092e\u094d\u0939\u0940 \u0935\u093f\u0937\u092f\u0940",
    nav_venues: "\u0938\u094d\u0925\u0933\u0947", nav_gallery: "\u0917\u0945\u0932\u0930\u0940",
    nav_contact: "\u0938\u0902\u092a\u0930\u094d\u0915",
    hero_title: "\u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u0909\u0924\u094d\u0938\u0935\u093e\u0938\u093e\u0920\u0940 \u090f\u0915 \u0936\u093e\u0939\u0940 \u0920\u093f\u0915\u093e\u0923",
    hero_explore: "\u0938\u094d\u0925\u0933\u0947 \u092a\u0939\u093e", hero_enquire: "\u091a\u094c\u0915\u0936\u0940 \u0915\u0930\u093e",
    about_title: "\u0906\u092e\u094d\u0939\u0940 \u0935\u093f\u0937\u092f\u0940",
    about_sub: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u092a\u0941\u0928\u094d\u0939\u093e \u0935\u094d\u092f\u093e\u0916\u094d\u092f\u093e!",
    about_p1: "<strong>\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937</strong> \u092f\u0947\u0925\u0947 \u0906\u092e\u094d\u0939\u0940 \u0921\u094b\u0902\u0917\u0930\u093e\u0902\u091a\u094d\u092f\u093e \u0936\u093e\u0902\u0924 \u0938\u094c\u0902\u0926\u0930\u094d\u092f\u093e\u0924 \u0905\u0938\u093e\u092e\u093e\u0928\u094d\u092f \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0924\u092f\u093e\u0930 \u0915\u0930\u0924\u094b. \u0906\u092e\u091a\u0947 \u0936\u093e\u0939\u0940 \u0935\u093e\u0921\u0947, \u0932\u0949\u0928\u094d\u0938 \u0906\u0923\u093f \u092a\u0945\u0932\u0947\u0938 \u092a\u0930\u0902\u092a\u0930\u093e \u0906\u0923\u093f \u0906\u0927\u0941\u0928\u093f\u0915\u0924\u0947\u091a\u0947 \u0938\u0941\u0902\u0926\u0930 \u092e\u093f\u0936\u094d\u0930\u0923 \u0906\u0939\u0947.",
    about_p2: "\u092f\u0947\u0925\u0940\u0932 \u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u0909\u0924\u094d\u0938\u0935 \u0939\u093e \u0938\u094c\u0902\u0926\u0930\u094d\u092f, \u0935\u093e\u0930\u0938\u093e \u0906\u0923\u093f \u092d\u093e\u0935\u0928\u093e\u0902\u091a\u0940 \u0905\u092d\u093f\u0935\u094d\u092f\u0915\u094d\u0924\u0940 \u0906\u0939\u0947. \u0906\u092e\u094d\u0939\u0940 \u0924\u0941\u092e\u091a\u0940 \u0938\u094d\u0935\u092a\u094d\u0928\u0947 \u0915\u0932\u094d\u092a\u0928\u0947\u092a\u0932\u0940\u0915\u0921\u0947 \u0909\u0924\u094d\u0938\u0935\u093e\u0924 \u0930\u0942\u092a\u093e\u0902\u0924\u0930\u093f\u0924 \u0915\u0930\u0924\u094b.",
    about_btn: "\u092a\u0942\u0930\u094d\u0923 \u0915\u0925\u093e \u0935\u093e\u091a\u093e",
    trust_1: "\u092a\u094d\u0930\u093f\u092e\u093f\u092f\u092e \u0938\u094d\u0925\u0933\u0947",
    trust_2: "\u0915\u0941\u091f\u0941\u0902\u092c\u093e\u0902\u091a\u093e \u0935\u093f\u0936\u094d\u0935\u093e\u0938",
    trust_3: "\u0928\u093f\u0938\u0930\u094d\u0917\u0930\u092e\u094d\u092f \u0938\u094d\u0925\u0933\u0947",
    parallax_title: "\u090f\u0915 \u0938\u094d\u0935\u092a\u094d\u0928\u093f\u0932 \u0938\u0941\u0930\u0941\u0935\u093e\u0924",
    venues_heading: "\u0906\u092e\u091a\u0947 \u0936\u093e\u0939\u0940 \u0935\u093f\u0935\u093e\u0939 \u0938\u094d\u0925\u0933\u0947",
    insta_heading: "\u0906\u092e\u091a\u094d\u092f\u093e \u0909\u0924\u094d\u0938\u0935\u093e\u0902\u091a\u0947 \u0905\u0927\u093f\u0915 \u0915\u094d\u0937\u0923",
    insta_follow: "\u0906\u092e\u091a\u094d\u092f\u093e \u0907\u0928\u094d\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e\u0935\u0930 \u092b\u0949\u0932\u094b \u0915\u0930\u093e",
    gallery_btn: "\u092a\u0942\u0930\u094d\u0923 \u0917\u0945\u0932\u0930\u0940 \u092a\u0939\u093e",
    events_title: "\u091c\u0940\u0935\u0928\u093e\u0924\u0940\u0932 \u0938\u0930\u094d\u0935\u093e\u0924 \u092e\u094b\u0920\u094d\u092f\u093e \u0915\u094d\u0937\u0923\u093e\u0902\u091a\u093e \u0906\u0928\u0902\u0926 \u0918\u094d\u092f\u093e",
    events_sub: "\u0935\u093f\u0935\u093e\u0939\u093e\u092a\u0932\u0940\u0915\u0921\u0947, <strong>\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937</strong> \u0939\u0947 \u091c\u0940\u0935\u0928\u093e\u0924\u0940\u0932 \u0938\u0930\u094d\u0935\u093e\u0924 \u092e\u0939\u0924\u094d\u0924\u094d\u0935\u093e\u091a\u094d\u092f\u093e \u092a\u094d\u0930\u0938\u0902\u0917\u093e\u0902\u0938\u093e\u0920\u0940 \u0928\u093f\u0935\u0921\u0932\u0947\u0932\u0947 \u0938\u094d\u0925\u0933 \u0906\u0939\u0947.",
    policies_heading: "\u0906\u092e\u091a\u0940 \u092e\u0942\u0932\u094d\u092f\u0947",
    policy_1: "\u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940 \u0938\u094d\u0925\u0933",
    policy_2: "\u092e\u0926\u094d\u092f\u092c\u0902\u0926\u0940",
    policy_3: "\u0938\u0941\u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093f\u0924 \u092c\u0941\u0915\u093f\u0902\u0917",
    venue_hills_title: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917", venue_hills_desc: "\u091c\u093e\u0926\u0942\u0908 \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917\u0938\u093e\u0920\u0940 \u0921\u094b\u0902\u0917\u0930\u092e\u093e\u0925\u094d\u092f\u093e\u0935\u0930\u0940\u0932 \u0936\u093e\u0939\u0940 \u0938\u094d\u0925\u0933\u0947.",
    venue_wada_title: "\u0935\u093e\u0921\u093e", venue_wada_desc: "\u092a\u093e\u0930\u0902\u092a\u093e\u0930\u093f\u0915 \u0935\u093e\u0921\u094d\u092f\u093e\u0924 \u092a\u0930\u0902\u092a\u0930\u093e \u0938\u093e\u091c\u0930\u0940 \u0915\u0930\u093e, \u0916\u0930\u0947 \u092e\u0939\u093e\u0930\u093e\u0937\u094d\u091f\u094d\u0930\u0940\u092f \u0905\u0928\u0941\u092d\u0935.",
    venue_palace_title: "\u092a\u0945\u0932\u0947\u0938", venue_palace_desc: "\u0906\u092e\u091a\u094d\u092f\u093e \u0936\u093e\u0939\u0940 \u092a\u0945\u0932\u0947\u0938\u092e\u0927\u094d\u092f\u0947 \u0936\u093e\u0939\u0940 \u0938\u094d\u0935\u093e\u0917\u0924 \u0938\u092e\u093e\u0930\u0902\u092d\u093e\u0902\u091a\u093e \u0905\u0928\u0941\u092d\u0935 \u0918\u094d\u092f\u093e.",
    venue_lawns_title: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0932\u0949\u0928\u094d\u0938", venue_lawns_desc: "\u0938\u0902\u0917\u0940\u0924, \u0939\u0933\u0926\u0940 \u0906\u0923\u093f \u0936\u093e\u0939\u0940 \u0935\u093f\u0935\u093e\u0939\u093e\u0938\u093e\u0920\u0940 \u0916\u0941\u0932\u0947 \u0906\u0915\u093e\u0936\u093e\u0916\u093e\u0932\u0940\u0932 \u0932\u0949\u0928\u094d\u0938.",
    event_1: "\u0938\u093e\u0916\u0930\u092a\u0941\u0921\u093e \u0938\u094b\u0939\u0933\u0947", event_2: "\u0930\u093f\u0938\u0947\u092a\u094d\u0936\u0928", event_3: "\u0938\u093e\u092e\u093e\u091c\u093f\u0915 \u0935 \u0938\u093e\u0902\u0938\u094d\u0915\u0943\u0924\u093f\u0915 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e",
    policy_1_desc: "\u0906\u092e\u091a\u094d\u092f\u093e \u0938\u094d\u0925\u0933\u093e\u0902\u0935\u0930 \u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940 \u091c\u0947\u0935\u0923 \u0926\u093f\u0932\u0947 \u091c\u093e\u0924\u0947.",
    policy_2_desc: "\u0938\u0930\u094d\u0935 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e\u093e\u0902\u092e\u0927\u094d\u092f\u0947 \u0915\u0921\u0915 \u092e\u0926\u094d\u092f\u092c\u0902\u0926\u0940 \u0927\u094b\u0930\u0923 \u092a\u093e\u0933\u0932\u0947 \u091c\u093e\u0924\u0947.",
    policy_3_desc: "\u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e\u093e\u0938\u093e\u0920\u0940 \u092a\u093e\u0930\u0926\u0930\u094d\u0936\u0915 \u0906\u0923\u093f \u0938\u0941\u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093f\u0924 \u092c\u0941\u0915\u093f\u0902\u0917 \u092a\u094d\u0930\u0915\u094d\u0930\u093f\u092f\u093e.",
    policies_btn: "\u0938\u0930\u094d\u0935 \u0927\u094b\u0930\u0923\u0947 \u092a\u0939\u093e", policies_btn_footer: "\u0927\u094b\u0930\u0923\u0947",
    contact_title: "\u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u093e",
    contact_sub: "\u0906\u092e\u094d\u0939\u093e\u0936\u0940 \u0938\u0902\u092a\u0930\u094d\u0915 \u0938\u093e\u0927\u093e \u0915\u093f\u0902\u0935\u093e \u0906\u092e\u091a\u0947 \u0938\u094d\u0925\u0933 \u0936\u094b\u0927\u093e",
    form_title: "\u091c\u0932\u0926 \u091a\u094c\u0915\u0936\u0940",
    form_name: "\u0928\u093e\u0935 *",
    form_phone: "\u092b\u094b\u0928 *",
    form_event: "\u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e\u093e\u091a\u093e \u092a\u094d\u0930\u0915\u093e\u0930 *",
    form_guests: "\u092a\u093e\u0939\u0941\u0923\u094d\u092f\u093e\u0902\u091a\u0940 \u0938\u0902\u0916\u094d\u092f\u093e *",
    form_theme: "\u0925\u0940\u092e (\u0910\u091a\u094d\u091b\u093f\u0915)",
    form_submit: "\u091a\u094c\u0915\u0936\u0940 \u092a\u093e\u0920\u0935\u093e",
    social_heading: "\u0938\u0902\u092a\u0930\u094d\u0915\u093e\u0924 \u0930\u093e\u0939\u093e",
    social_sub: "\u0905\u0935\u093f\u0938\u094d\u092e\u0930\u0923\u0940\u092f \u0935\u093f\u0935\u093e\u0939 \u0915\u094d\u0937\u0923, \u0938\u091c\u093e\u0935\u091f \u092a\u094d\u0930\u0947\u0930\u0923\u093e \u0906\u0923\u093f \u0917\u094d\u0930\u093e\u0939\u0915 \u0915\u0925\u093e\u0902\u0938\u093e\u0920\u0940 \u0906\u092e\u094d\u0939\u093e\u0932\u093e \u092b\u0949\u0932\u094b \u0915\u0930\u093e.",
    footer_tagline: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 &bull; \u0932\u0949\u0928\u094d\u0938 &bull; \u0935\u093e\u0921\u0947 &bull; \u092a\u0945\u0932\u0947\u0938",
    map_tab_premium: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e", map_tab_palace: "\u092a\u0945\u0932\u0947\u0938",
    ap_hero_title: "\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u0935\u093f\u0937\u092f\u0940", ap_hero_sub: "\u0906\u092e\u091a\u0940 \u0915\u0925\u093e, \u0906\u092e\u091a\u093e \u0935\u093e\u0930\u0938\u093e",
    ap_heading: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u092a\u0941\u0928\u094d\u0939\u093e \u0935\u094d\u092f\u093e\u0916\u094d\u092f\u093e",
    ap_p1: "<strong>\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937</strong> \u092f\u0947\u0925\u0947 \u0906\u092e\u094d\u0939\u0940 \u0930\u093e\u091c\u0917\u0941\u0930\u0941\u0928\u0917\u0930, \u092a\u0941\u0923\u0947\u091c\u0935\u0933\u0940\u0932 \u0921\u094b\u0902\u0917\u0930\u093e\u0902\u091a\u094d\u092f\u093e \u0936\u093e\u0902\u0924 \u0938\u094c\u0902\u0926\u0930\u094d\u092f\u093e\u0924 \u0905\u0938\u093e\u092e\u093e\u0928\u094d\u092f \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0924\u092f\u093e\u0930 \u0915\u0930\u0923\u094d\u092f\u093e\u0938\u093e\u0920\u0940 \u0938\u092e\u0930\u094d\u092a\u093f\u0924 \u0906\u0939\u094b\u0924. \u0906\u092e\u091a\u0947 \u0936\u093e\u0939\u0940 \u0935\u093e\u0921\u0947, \u0932\u0949\u0928\u094d\u0938 \u0906\u0923\u093f \u092a\u0945\u0932\u0947\u0938 \u092a\u0930\u0902\u092a\u0930\u093e \u0906\u0923\u093f \u0906\u0927\u0941\u0928\u093f\u0915\u0924\u0947\u091a\u0947 \u0938\u0941\u0930\u0947\u0916 \u092e\u093f\u0936\u094d\u0930\u0923 \u0906\u0939\u0947.",
    ap_p2: "\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u092f\u0947\u0925\u0940\u0932 \u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u0909\u0924\u094d\u0938\u0935 \u0939\u093e \u0938\u094c\u0902\u0926\u0930\u094d\u092f, \u0935\u093e\u0930\u0938\u093e \u0906\u0923\u093f \u0939\u0943\u0926\u092f\u0938\u094d\u092a\u0930\u094d\u0936\u0940 \u0915\u094d\u0937\u0923\u093e\u0902\u0928\u093e \u0909\u091c\u093e\u0933\u093e \u0926\u0947\u0924\u094b.",
    ap_p3: "\u0906\u092e\u091a\u0940 \u0905\u0928\u0941\u092d\u0935\u0940 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e \u0938\u092e\u0928\u094d\u0935\u092f\u0915 \u091f\u0940\u092e \u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u0915\u0941\u091f\u0941\u0902\u092c\u093e\u0938\u094b\u092c\u0924 \u0915\u093e\u092e \u0915\u0930\u0924\u0947 \u0906\u0923\u093f \u0924\u094d\u092f\u093e\u0902\u091a\u0940 \u0926\u0943\u0937\u094d\u091f\u0940 \u092a\u094d\u0930\u0924\u094d\u092f\u0915\u094d\u0937\u093e\u0924 \u0906\u0923\u0924\u0947.",
    ap_p4: "\u0906\u092e\u091a\u093e \u0935\u093f\u0936\u094d\u0935\u093e\u0938 \u0906\u0939\u0947 \u0915\u0940 \u0938\u094d\u0925\u0933 \u0938\u0902\u092a\u0942\u0930\u094d\u0923 \u0909\u0924\u094d\u0938\u0935\u093e\u091a\u0940 \u092d\u093e\u0935\u0928\u093e \u0920\u0930\u0935\u0924\u0947. \u092e\u094d\u0939\u0923\u0942\u0928\u091a \u0906\u092e\u091a\u0940 \u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u092e\u093e\u0932\u092e\u0924\u094d\u0924\u093e \u0935\u0947\u0917\u0933\u093e \u0905\u0928\u0941\u092d\u0935 \u0926\u0947\u0924\u093e\u0928\u093e \u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937\u091a\u0947 \u0935\u0948\u0936\u093f\u0937\u094d\u091f\u094d\u092f \u091c\u092a\u0924\u0947.",
    ap_why_heading: "\u0906\u092e\u094d\u0939\u093e\u0932\u093e \u0915\u093e \u0928\u093f\u0935\u0921\u093e",
    ap_feat1_title: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0938\u094d\u0925\u0933\u0947", ap_feat1_desc: "\u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u092a\u094d\u0930\u092e\u093e\u0923\u093e\u091a\u094d\u092f\u093e \u0909\u0924\u094d\u0938\u0935\u093e\u0938\u093e\u0920\u0940 \u091a\u093e\u0930 \u0935\u0947\u0917\u0933\u0947 \u0938\u094d\u0925\u0933 \u092a\u094d\u0930\u0915\u093e\u0930.",
    ap_feat2_title: "\u0928\u093f\u0938\u0930\u094d\u0917\u0930\u092e\u094d\u092f \u0938\u094d\u0925\u0933", ap_feat2_desc: "\u0930\u093e\u091c\u0917\u0941\u0930\u0941\u0928\u0917\u0930\u091c\u0935\u0933\u0940\u0932 \u0921\u094b\u0902\u0917\u0930\u093e\u0902\u092e\u0927\u094d\u092f\u0947, \u0928\u093f\u0938\u0930\u094d\u0917\u093e\u091a\u094d\u092f\u093e \u0938\u094c\u0902\u0926\u0930\u094d\u092f\u093e\u0928\u0947 \u0935\u0947\u0922\u0932\u0947\u0932\u0947.",
    ap_feat3_title: "\u0915\u0941\u091f\u0941\u0902\u092c\u093e\u0902\u091a\u093e \u0935\u093f\u0936\u094d\u0935\u093e\u0938", ap_feat3_desc: "\u0936\u0947\u0915\u0921\u094b \u0915\u0941\u091f\u0941\u0902\u092c\u093e\u0902\u0928\u0940 \u0906\u092e\u091a\u094d\u092f\u093e\u0938\u094b\u092c\u0924 \u0924\u094d\u092f\u093e\u0902\u091a\u0947 \u0905\u0928\u092e\u094b\u0932 \u0915\u094d\u0937\u0923 \u0938\u093e\u091c\u0930\u0947 \u0915\u0947\u0932\u0947.",
    ap_feat4_title: "\u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940 \u0935 \u092e\u0926\u094d\u092f\u092c\u0902\u0926\u0940", ap_feat4_desc: "\u0938\u0930\u094d\u0935 \u0909\u0924\u094d\u0938\u0935\u093e\u0902\u0938\u093e\u0920\u0940 \u0938\u094d\u0935\u091a\u094d\u091b \u0906\u0923\u093f \u0915\u0941\u091f\u0941\u0902\u092c\u0938\u094d\u0928\u0947\u0939\u0940 \u0935\u093e\u0924\u093e\u0935\u0930\u0923.",
    ap_cta: "\u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u093e",
    vp_hero_title: "\u0906\u092e\u091a\u0947 \u0938\u094d\u0925\u0933\u0947", vp_hero_sub: "\u0924\u0941\u092e\u091a\u094d\u092f\u093e \u0909\u0924\u094d\u0938\u0935\u093e\u0938\u093e\u0920\u0940 \u092f\u094b\u0917\u094d\u092f \u0938\u094d\u0925\u0933 \u0928\u093f\u0935\u0921\u093e",
    vc_palace_desc: "\u0906\u092e\u091a\u094d\u092f\u093e \u0936\u093e\u0939\u0940 \u092a\u0945\u0932\u0947\u0938\u092e\u0927\u094d\u092f\u0947 \u0936\u093e\u0939\u0940 \u0938\u094d\u0935\u093e\u0917\u0924 \u0938\u092e\u093e\u0930\u0902\u092d\u093e\u091a\u093e \u0905\u0928\u0941\u092d\u0935 \u0918\u094d\u092f\u093e. \u0915\u094d\u0937\u092e\u0924\u093e: 1200 \u092a\u093e\u0939\u0941\u0923\u0947.",
    vc_wada_desc: "\u092a\u093e\u0930\u0902\u092a\u093e\u0930\u093f\u0915 \u0935\u093e\u0921\u094d\u092f\u093e\u0924 \u092e\u0939\u093e\u0930\u093e\u0937\u094d\u091f\u094d\u0930\u0940\u092f \u0938\u094d\u0925\u093e\u092a\u0924\u094d\u092f\u0915\u0932\u0947\u091a\u093e \u0905\u0928\u0941\u092d\u0935. \u0915\u094d\u0937\u092e\u0924\u093e: 500 \u092a\u093e\u0939\u0941\u0923\u0947.",
    vc_lawns_desc: "\u0938\u0902\u0917\u0940\u0924, \u0939\u0933\u0926\u0940 \u0906\u0923\u093f \u0936\u093e\u0939\u0940 \u0935\u093f\u0935\u093e\u0939\u093e\u0938\u093e\u0920\u0940 \u0916\u0941\u0932\u0947 \u0906\u0915\u093e\u0936\u093e\u0916\u093e\u0932\u0940\u0932 \u0932\u0949\u0928\u094d\u0938. \u0915\u094d\u0937\u092e\u0924\u093e: 1500 \u092a\u093e\u0939\u0941\u0923\u0947.",
    vc_hills_desc: "\u091c\u093e\u0926\u0942\u0908 \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917\u0938\u093e\u0920\u0940 \u0928\u093f\u0938\u0930\u094d\u0917\u093e\u0924\u0940\u0932 \u0921\u094b\u0902\u0917\u0930\u092e\u093e\u0925\u094d\u092f\u093e\u0935\u0930\u0940\u0932 \u0936\u093e\u0939\u0940 \u0938\u094d\u0925\u0933\u0947. \u0915\u094d\u0937\u092e\u0924\u093e: 800 \u092a\u093e\u0939\u0941\u0923\u0947.",
    gp_hero_title: "\u0917\u0945\u0932\u0930\u0940", gp_hero_sub: "\u0915\u093e\u092f\u092e\u0938\u094d\u0935\u0930\u0942\u092a \u091f\u093f\u0915\u0923\u093e\u0930\u0947 \u0915\u094d\u0937\u0923",
    gp_heading: "\u0906\u092e\u091a\u0947 \u0938\u094d\u0925\u0933\u0947 \u0906\u0923\u093f \u0909\u0924\u094d\u0938\u0935",
    gp_insta_heading: "\u0906\u092e\u091a\u094d\u092f\u093e \u0907\u0928\u094d\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e\u0935\u0930\u0942\u0928",
    gp_insta_follow: "\u0907\u0928\u094d\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e\u0935\u0930 \u0906\u092e\u091a\u094d\u092f\u093e \u092a\u094d\u0930\u0935\u093e\u0938\u093e\u091a\u0947 \u0905\u0928\u0941\u0938\u0930\u0923 \u0915\u0930\u093e",
    gm_pill: "\u0928\u093f\u0935\u0921\u0932\u0947\u0932\u0947 \u0935\u093f\u091d\u094d\u092f\u0941\u0905\u0932 \u091c\u0930\u094d\u0928\u0932",
    gm_stat1: "\u0935\u0947\u0917\u0935\u0947\u0917\u0933\u094d\u092f\u093e \u0938\u094d\u0925\u0933 \u0936\u0948\u0932\u0940",
    gm_stat2: "\u092a\u093e\u0939\u0941\u0923\u0947 \u0915\u094d\u0937\u092e\u0924\u093e \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e",
    gm_stat3: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0907\u0928-\u0939\u093e\u0909\u0938 \u0905\u0928\u0941\u092d\u0935",
    gm_heading: "\u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u0938\u094d\u0925\u0933\u093e\u0924\u0940\u0932 \u0909\u0924\u094d\u0938\u0935",
    gm_lead: "\u0935\u093e\u0921\u093e, \u092a\u0945\u0932\u0947\u0938, \u0939\u093f\u0932\u094d\u0938 \u0906\u0923\u093f \u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0932\u0949\u0928\u094d\u0938 \u092f\u0947\u0925\u0940\u0932 \u0915\u094d\u0930\u0941\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u0938\u094d\u0925\u0933\u093e\u0902\u091a\u093e \u0915\u094d\u092f\u0941\u0930\u0947\u091f\u0947\u0921 \u0926\u0943\u0936\u094d\u092f\u0926\u0930\u094d\u0936\u0928.",
    gr_heading: "\u0917\u0942\u0917\u0932 \u0930\u093f\u0935\u094d\u0939\u094d\u092f\u0942\u091c",
    gr_kicker: "\u0917\u0942\u0917\u0932 \u092e\u0945\u092a\u094d\u0938 \u0930\u0947\u091f\u093f\u0902\u0917",
    gr_meta1: "\u0915\u094d\u0930\u0941\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0932\u0949\u0928\u094d\u0938 \u0917\u0942\u0917\u0932 \u092e\u0945\u092a\u094d\u0938\u0935\u0930 \u0935\u0947\u0921\u093f\u0902\u0917 \u0935\u0947\u0928\u094d\u092f\u0942 \u092e\u094d\u0939\u0923\u0942\u0928 \u0932\u093f\u0938\u094d\u091f \u0906\u0939\u0947.",
    gr_meta2: "\u0917\u0942\u0917\u0932 \u092e\u0945\u092a\u094d\u0938\u0935\u0930 \u0928\u0935\u0940\u0928\u093e\u0924\u092e \u0930\u093f\u0935\u094d\u0939\u094d\u092f\u0942\u091c, \u0926\u093f\u0936\u093e \u0906\u0923\u093f \u092b\u094b\u091f\u094b \u092a\u0939\u093e.",
    gr_btn_maps: "\u0917\u0942\u0917\u0932 \u092e\u0945\u092a\u094d\u0938\u0935\u0930 \u092a\u0939\u093e",
    gr_btn_read: "\u0930\u093f\u0935\u094d\u0939\u094d\u092f\u0942\u091c \u0935\u093e\u091a\u093e",
    gr_profile: "\u092c\u093f\u091d\u0928\u0947\u0938 \u092a\u094d\u0930\u094b\u092b\u093e\u0907\u0932",
    gr_label_category: "\u0936\u094d\u0930\u0947\u0923\u0940",
    gr_val_category: "\u0935\u093f\u0935\u093e\u0939 \u0938\u094d\u0925\u0933",
    gr_label_location: "\u0938\u094d\u0925\u093e\u0928",
    gr_label_hours: "\u0935\u094d\u092f\u0935\u0938\u093e\u092f\u093f\u0915 \u0935\u0947\u0933\u093e",
    gr_val_hours: "\u0917\u0942\u0917\u0932 \u092e\u0945\u092a\u094d\u0938\u0928\u0941\u0938\u093e\u0930 \u0938\u0927\u094d\u092f\u093e 24 \u0924\u093e\u0938 \u0909\u092a\u0932\u092c\u094d\u0927.",
    cp_locations: "\u0906\u092e\u091a\u0947 \u0938\u094d\u0925\u0933\u0947",
    cp_hero_sub: "आमच्या टीमशी स्थळ भेट, कार्यक्रम नियोजन आणि उपलब्ध तारखांसाठी संपर्क साधा.",
    cp_consultation_kicker: "कार्यक्रम सल्लामसलत",
    cp_consultation_title: "तुमचा उत्सव स्पष्टतेने नियोजित करा",
    cp_consultation_intro: "कार्यक्रमाचा प्रकार आणि पाहुण्यांची संख्या सांगा, आम्ही तुमच्यासाठी योग्य स्थळ निवडण्यात मदत करू.",
    cp_action_plan: "तुमचा कार्यक्रम नियोजित करा",
    cp_action_whatsapp: "थेट WhatsApp वर संपर्क करा",
    cp_action_touch: "संपर्क साधा",
    cp_action_calltime: "सकाळी 9 ते संध्याकाळी 6 दरम्यान कॉल करा",
    cp_label_phone: "फोन",
    cp_label_email: "ईमेल",
    cp_label_address: "पत्ता",
    cp_label_timings: "कार्यालयीन वेळ",
    cp_label_instagram: "इंस्टाग्राम",
    cp_label_maps: "गूगल नकाशे",
    cp_view_map: "लोकेशन नकाशा पहा",
    cp_form_name: "नाव",
    cp_form_phone: "संपर्क क्रमांक",
    cp_form_email: "ईमेल",
    cp_form_event: "कार्यक्रमाचा प्रकार",
    cp_form_guests: "पाहुण्यांची संख्या",
    cp_form_theme: "थीम / सजावट पसंती",
    cp_form_message: "अतिरिक्त तपशील",
    cp_form_submit: "उपलब्धता तपासा",
    cp_form_success: "धन्यवाद. आमची टीम लवकरच तुमच्याशी संपर्क करेल.",
    pp_hero_title: "\u0906\u092e\u091a\u0940 \u0927\u094b\u0930\u0923\u0947", pp_hero_sub: "\u092a\u093e\u0930\u0926\u0930\u094d\u0936\u0915, \u0928\u094d\u092f\u093e\u092f\u094d\u092f \u0906\u0923\u093f \u0938\u0941\u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093f\u0924",
    pp_booking_title: "\u092c\u0941\u0915\u093f\u0902\u0917 \u0906\u0923\u093f \u0906\u0930\u0915\u094d\u0937\u0923",
    pp_b1: "\u0906\u0917\u093e\u0909 \u092a\u0947\u092e\u0947\u0902\u091f \u0906\u0923\u093f \u0938\u094d\u0935\u093e\u0915\u094d\u0937\u0930\u0940 \u0915\u0930\u093e\u0930\u0928\u093e\u092e\u094d\u092f\u093e\u0928\u0902\u0924\u0930\u091a \u0938\u094d\u0925\u0933 \u092c\u0941\u0915\u093f\u0902\u0917 \u0928\u093f\u0936\u094d\u091a\u093f\u0924 \u0939\u094b\u0924\u0947.",
    pp_b2: "\u0924\u093e\u0930\u0940\u0916 \u0928\u093f\u0936\u094d\u091a\u093f\u0924 \u0915\u0930\u0923\u094d\u092f\u093e\u0938\u093e\u0920\u0940 \u0915\u093f\u092e\u093e\u0928 50% \u0906\u0917\u093e\u0909 \u092a\u0947\u092e\u0947\u0902\u091f \u0906\u0935\u0936\u094d\u092f\u0915 \u0906\u0939\u0947.",
    pp_b3: "\u092c\u0941\u0915\u093f\u0902\u0917 \u0924\u093e\u0930\u0916\u093e \u0932\u093f\u0916\u093f\u0924 \u0938\u0902\u092e\u0924\u0940\u0936\u093f\u0935\u093e\u092f \u0907\u0924\u0930 \u092a\u0915\u094d\u0937\u093e\u0902\u0928\u093e \u0939\u0938\u094d\u0924\u093e\u0902\u0924\u0930\u093f\u0924 \u0915\u0930\u0924\u093e \u092f\u0947\u0924 \u0928\u093e\u0939\u0940\u0924.",
    pp_b4: "\u0906\u0917\u093e\u0909 \u092a\u0947\u092e\u0947\u0902\u091f\u0936\u093f\u0935\u093e\u092f 7 \u0926\u093f\u0935\u0938\u093e\u0902\u0928\u0902\u0924\u0930 \u0924\u093e\u0924\u094d\u092a\u0941\u0930\u0924\u0947 \u0906\u0930\u0915\u094d\u0937\u0923 \u0930\u0926\u094d\u0926 \u0939\u094b\u0924\u0947.",
    pp_b5: "\u0938\u0930\u094d\u0935 \u092c\u0941\u0915\u093f\u0902\u0917 \u092a\u094d\u0930\u0925\u092e \u092f\u0947\u0923\u093e\u0930\u094d\u092f\u093e\u0938 \u092a\u094d\u0930\u0925\u092e \u0938\u0947\u0935\u093e \u092f\u093e \u0924\u0924\u094d\u0924\u094d\u0935\u093e\u0935\u0930 \u0906\u0927\u093e\u0930\u093f\u0924 \u0906\u0939\u0947\u0924.",
    pp_payment_title: "\u092a\u0947\u092e\u0947\u0902\u091f \u0905\u091f\u0940",
    pp_pay1: "\u0909\u0930\u094d\u0935\u0930\u093f\u0924 \u0936\u093f\u0932\u094d\u0932\u0915 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e\u093e\u091a\u094d\u092f\u093e \u0915\u093f\u092e\u093e\u0928 15 \u0926\u093f\u0935\u0938 \u0906\u0927\u0940 \u092a\u0942\u0930\u094d\u0923 \u0915\u0930\u093e\u0935\u0940 \u0932\u093e\u0917\u0924\u0947.",
    pp_pay2: "\u092c\u0901\u0915 \u091f\u094d\u0930\u093e\u0928\u094d\u0938\u094d\u092b\u0930, UPI \u0915\u093f\u0902\u0935\u093e \u091a\u0947\u0915\u0926\u094d\u0935\u093e\u0930\u0947 \u092a\u0947\u092e\u0947\u0902\u091f \u0915\u0930\u0924\u093e \u092f\u0947\u0924\u0947.",
    pp_pay3: "\u092c\u0941\u0915\u093f\u0902\u0917\u0928\u0902\u0924\u0930 \u0905\u0924\u093f\u0930\u093f\u0915\u094d\u0924 \u0938\u0947\u0935\u093e \u0935\u093e \u092c\u0926\u0932\u093e\u0902\u0938\u093e\u0920\u0940 \u0938\u094d\u0935\u0924\u0902\u0924\u094d\u0930 \u092c\u093f\u0932 \u0906\u0915\u093e\u0930\u0932\u0947 \u091c\u093e\u0908\u0932.",
    pp_pay4: "GST \u0906\u0923\u093f \u0932\u093e\u0917\u0942 \u0915\u0930 \u0938\u0930\u0915\u093e\u0930\u0940 \u0928\u093f\u092f\u092e\u093e\u0928\u0941\u0938\u093e\u0930 \u0906\u0915\u093e\u0930\u0932\u0947 \u091c\u093e\u0924\u0940\u0932.",
    pp_rules_title: "\u0938\u094d\u0925\u0933 \u0928\u093f\u092f\u092e \u0906\u0923\u093f \u092e\u093e\u0930\u094d\u0917\u0926\u0930\u094d\u0936\u0928",
    pp_r1: "\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u0939\u0947 <strong>\u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940</strong> \u0938\u094d\u0925\u0933 \u0906\u0939\u0947. \u092e\u093e\u0902\u0938\u093e\u0939\u093e\u0930\u093e\u0932\u093e \u092a\u0930\u0935\u093e\u0928\u0917\u0940 \u0928\u093e\u0939\u0940.",
    pp_r2: "\u0906\u092e\u091a\u094d\u092f\u093e \u0915\u094b\u0923\u0924\u094d\u092f\u093e\u0939\u0940 \u092a\u0930\u093f\u0938\u0930\u093e\u0924 <strong>\u092e\u0926\u094d\u092f\u093e\u0932\u093e</strong> \u092a\u0930\u0935\u093e\u0928\u0917\u0940 \u0928\u093e\u0939\u0940.",
    pp_r3: "\u092b\u091f\u093e\u0915\u0947 \u0915\u093f\u0902\u0935\u093e \u092e\u094b\u0920\u094d\u092f\u093e \u0906\u0935\u093e\u091c\u093e\u091a\u0947 \u092a\u093e\u092f\u0930\u094b\u091f\u0947\u0915\u094d\u0928\u093f\u0915\u094d\u0938 \u0935\u093e\u092a\u0930\u0923\u094d\u092f\u093e\u0938 \u092a\u0930\u0935\u093e\u0928\u0917\u0940 \u0928\u093e\u0939\u0940.",
    pp_r4: "\u0920\u0930\u0932\u0947\u0932\u094d\u092f\u093e \u0935\u0947\u0933\u0947\u0924 \u0938\u094d\u0925\u0933 \u0930\u093f\u0915\u093e\u092e\u0947 \u0915\u0930\u093e\u0935\u0947. \u0905\u0924\u093f\u0930\u093f\u0915\u094d\u0924 \u0935\u0947\u0933\u0947\u0938\u093e\u0920\u0940 \u0936\u0941\u0932\u094d\u0915 \u0932\u093e\u0917\u0942 \u0936\u0915\u0924\u094b.",
    pp_r5: "\u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e\u093e\u0926\u0930\u092e\u094d\u092f\u093e\u0928 \u0938\u094d\u0925\u0933\u093e\u091a\u094d\u092f\u093e \u092e\u093e\u0932\u092e\u0924\u094d\u0924\u0947\u091a\u0947 \u0915\u094b\u0923\u0924\u0947\u0939\u0940 \u0928\u0941\u0915\u0938\u093e\u0928 \u0939\u094b\u0924 \u0905\u0938\u0947\u0932 \u0924\u0930 \u0924\u094d\u092f\u093e\u091a\u0940 \u091c\u092c\u093e\u092c\u0926\u093e\u0930\u0940 \u092a\u093e\u0939\u0941\u0923\u094d\u092f\u093e\u0902\u091a\u0940 \u0906\u0939\u0947.",
    pp_r6: "\u092c\u093e\u0939\u0947\u0930\u0940\u0932 \u0915\u0947\u091f\u0930\u0930\u094d\u0938\u0928\u093e \u092a\u0930\u0935\u093e\u0928\u0917\u0940 \u0928\u093e\u0939\u0940. \u0906\u092e\u091a\u094d\u092f\u093e \u0938\u094d\u0935\u0924:\u091a\u094d\u092f\u093e \u0915\u0947\u091f\u0930\u093f\u0902\u0917 \u0938\u0947\u0935\u093e \u0909\u092a\u0932\u092c\u094d\u0927 \u0906\u0939\u0947\u0924.",
    pp_r7: "\u0938\u0902\u0917\u0940\u0924 \u0906\u0923\u093f DJ \u0938\u093f\u0938\u094d\u091f\u092e \u0938\u094d\u0925\u093e\u0928\u093f\u0915 \u0906\u0935\u093e\u091c \u0928\u093f\u092f\u092e\u093e\u0902\u0928\u0941\u0938\u093e\u0930 \u0905\u0938\u093e\u0935\u0947\u0924.",
    pp_cancel_title: "\u0930\u0926\u094d\u0926 \u0927\u094b\u0930\u0923",
    pp_c1: "60+ \u0926\u093f\u0935\u0938 \u0906\u0927\u0940 \u0930\u0926\u094d\u0926: \u0906\u0917\u093e\u0909\u091a\u093e 70% \u092a\u0930\u0924\u093e\u0935\u093e.",
    pp_c2: "30-60 \u0926\u093f\u0935\u0938 \u0906\u0927\u0940 \u0930\u0926\u094d\u0926: \u0906\u0917\u093e\u0909\u091a\u093e 40% \u092a\u0930\u0924\u093e\u0935\u093e.",
    pp_c3: "30 \u0926\u093f\u0935\u0938\u093e\u0902\u091a\u094d\u092f\u093e \u0906\u0924: \u0915\u094b\u0923\u0924\u093e\u0939\u0940 \u092a\u0930\u0924\u093e\u0935\u093e \u0928\u093e\u0939\u0940.",
    pp_c4: "\u0924\u093e\u0930\u0940\u0916 \u092c\u0926\u0932 \u0909\u092a\u0932\u092c\u094d\u0927\u0924\u0947\u0935\u0930 \u0905\u0935\u0932\u0902\u092c\u0942\u0928 \u0906\u0939\u0947 \u0906\u0923\u093f \u092a\u0941\u0928\u0930\u094d\u0928\u093f\u092f\u094b\u091c\u0928 \u0936\u0941\u0932\u094d\u0915 \u0932\u093e\u0917\u0942 \u0936\u0915\u0924\u094b.",
    pp_cta: "\u092a\u094d\u0930\u0936\u094d\u0928 \u0906\u0939\u0947\u0924? \u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u093e"
  },
  hi: {
    nav_home: "\u0939\u094b\u092e", nav_about: "\u0939\u092e\u093e\u0930\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902",
    nav_venues: "\u0938\u094d\u0925\u093e\u0928", nav_gallery: "\u0917\u0948\u0932\u0930\u0940",
    nav_contact: "\u0938\u0902\u092a\u0930\u094d\u0915",
    hero_title: "\u0939\u0930 \u0909\u0924\u094d\u0938\u0935 \u0915\u0947 \u0932\u093f\u090f \u090f\u0915 \u0936\u093e\u0939\u0940 \u0938\u094d\u0925\u093e\u0928",
    hero_explore: "\u0938\u094d\u0925\u093e\u0928 \u0926\u0947\u0916\u0947\u0902", hero_enquire: "\u092a\u0942\u091b\u0924\u093e\u091b \u0915\u0930\u0947\u0902",
    about_title: "\u0939\u092e\u093e\u0930\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902",
    about_sub: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0915\u094b \u0928\u092f\u093e \u0930\u0942\u092a!",
    about_p1: "<strong>\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937</strong> \u092e\u0947\u0902 \u0939\u092e \u092a\u0939\u093e\u0921\u093c\u093f\u092f\u094b\u0902 \u0915\u0940 \u0936\u093e\u0902\u0924 \u0938\u0941\u0902\u0926\u0930\u0924\u093e \u092e\u0947\u0902 \u0905\u0938\u093e\u0927\u093e\u0930\u0923 \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0924\u0948\u092f\u093e\u0930 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u0939\u092e\u093e\u0930\u0947 \u0936\u093e\u0939\u0940 \u0935\u093e\u0921\u0947, \u0932\u0949\u0928 \u0914\u0930 \u092e\u0939\u0932 \u092a\u0930\u0902\u092a\u0930\u093e \u0914\u0930 \u0906\u0927\u0941\u0928\u093f\u0915\u0924\u093e \u0915\u093e \u0938\u0941\u0902\u0926\u0930 \u092e\u093f\u0936\u094d\u0930\u0923 \u0939\u0948\u0964",
    about_p2: "\u092f\u0939\u093e\u0901 \u0915\u093e \u0939\u0930 \u0909\u0924\u094d\u0938\u0935 \u0938\u094c\u0902\u0926\u0930\u094d\u092f, \u0935\u093f\u0930\u093e\u0938\u0924 \u0914\u0930 \u092d\u093e\u0935\u0928\u093e\u0913\u0902 \u0915\u0940 \u0905\u092d\u093f\u0935\u094d\u092f\u0915\u094d\u0924\u093f \u0939\u0948\u0964 \u0939\u092e \u0906\u092a\u0915\u0947 \u0938\u092a\u0928\u094b\u0902 \u0915\u094b \u0915\u0932\u094d\u092a\u0928\u093e \u0938\u0947 \u092a\u0930\u0947 \u0909\u0924\u094d\u0938\u0935 \u092e\u0947\u0902 \u092c\u0926\u0932 \u0926\u0947\u0924\u0947 \u0939\u0948\u0902\u0964",
    about_btn: "\u092a\u0942\u0930\u0940 \u0915\u0939\u093e\u0928\u0940 \u092a\u0922\u093c\u0947\u0902",
    trust_1: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0938\u094d\u0925\u093e\u0928",
    trust_2: "\u092a\u0930\u093f\u0935\u093e\u0930\u094b\u0902 \u0915\u093e \u0935\u093f\u0936\u094d\u0935\u093e\u0938",
    trust_3: "\u092e\u0928\u094b\u0930\u092e \u0938\u094d\u0925\u093e\u0928",
    parallax_title: "\u090f\u0915 \u0938\u092a\u0928\u094b\u0902 \u0915\u0940 \u0936\u0941\u0930\u0941\u0906\u0924",
    venues_heading: "\u0939\u092e\u093e\u0930\u0947 \u0936\u093e\u0939\u0940 \u0935\u093f\u0935\u093e\u0939 \u0938\u094d\u0925\u093e\u0928",
    insta_heading: "\u0939\u092e\u093e\u0930\u0947 \u0909\u0924\u094d\u0938\u0935\u094b\u0902 \u0915\u0947 \u0914\u0930 \u092a\u0932",
    insta_follow: "\u0907\u0902\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e \u092a\u0930 \u0939\u092e\u0947\u0902 \u092b\u0949\u0932\u094b \u0915\u0930\u0947\u0902",
    gallery_btn: "\u092a\u0942\u0930\u0940 \u0917\u0948\u0932\u0930\u0940 \u0926\u0947\u0916\u0947\u0902",
    events_title: "\u091c\u0940\u0935\u0928 \u0915\u0947 \u0938\u092c\u0938\u0947 \u092c\u0921\u093c\u0947 \u092a\u0932\u094b\u0902 \u0915\u093e \u091c\u0936\u094d\u0928 \u092e\u0928\u093e\u090f\u0901",
    events_sub: "\u0936\u093e\u0926\u093f\u092f\u094b\u0902 \u0938\u0947 \u092a\u0930\u0947, <strong>\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937</strong> \u091c\u0940\u0935\u0928 \u0915\u0947 \u0938\u092c\u0938\u0947 \u0905\u0928\u092e\u094b\u0932 \u0905\u0935\u0938\u0930\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u091a\u0941\u0928\u093e \u0939\u0941\u0906 \u0938\u094d\u0925\u093e\u0928 \u0939\u0948\u0964",
    policies_heading: "\u0939\u092e\u093e\u0930\u0947 \u092e\u0942\u0932\u094d\u092f",
    policy_1: "\u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940 \u0938\u094d\u0925\u093e\u0928",
    policy_2: "\u0936\u0930\u093e\u092c \u092c\u0902\u0926\u0940",
    policy_3: "\u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093f\u0924 \u092c\u0941\u0915\u093f\u0902\u0917",
    venue_hills_title: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917", venue_hills_desc: "\u091c\u093e\u0926\u0942\u0908 \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0915\u0947 \u0932\u093f\u090f \u092a\u0939\u093e\u0921\u093c\u0940 \u092a\u0930 \u0936\u093e\u0939\u0940 \u0938\u094d\u0925\u093e\u0928.",
    venue_wada_title: "\u0935\u093e\u0921\u093e", venue_wada_desc: "\u092a\u0930\u0902\u092a\u0930\u093e\u0917\u0924 \u0935\u093e\u0921\u093c\u0947 \u092e\u0947\u0902 \u092a\u0930\u0902\u092a\u0930\u093e \u0915\u093e \u091c\u0936\u094d\u0928 \u092e\u0928\u093e\u090f\u0901, \u0905\u0938\u0932\u0940 \u092e\u0939\u093e\u0930\u093e\u0937\u094d\u091f\u094d\u0930\u0940\u092f \u0905\u0928\u0941\u092d\u0935.",
    venue_palace_title: "\u092a\u0948\u0932\u0947\u0938", venue_palace_desc: "\u0939\u092e\u093e\u0930\u0947 \u0936\u093e\u0939\u0940 \u092a\u0948\u0932\u0947\u0938 \u092e\u0947\u0902 \u0936\u093e\u0939\u0940 \u0938\u094d\u0935\u093e\u0917\u0924 \u0938\u092e\u093e\u0930\u094b\u0939 \u0915\u093e \u0905\u0928\u0941\u092d\u0935 \u0915\u0930\u0947\u0902.",
    venue_lawns_title: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0932\u0949\u0928", venue_lawns_desc: "\u0938\u0902\u0917\u0940\u0924, \u0939\u0932\u094d\u0926\u0940 \u0914\u0930 \u0936\u093e\u0939\u0940 \u0935\u093f\u0935\u093e\u0939 \u0915\u0947 \u0932\u093f\u090f \u0916\u0941\u0932\u0947 \u0906\u0938\u092e\u093e\u0928 \u0915\u0947 \u0928\u0940\u091a\u0947 \u0932\u0949\u0928.",
    event_1: "\u0938\u0917\u093e\u0908 \u0938\u092e\u093e\u0930\u094b\u0939", event_2: "\u0930\u093f\u0938\u0947\u092a\u094d\u0936\u0928", event_3: "\u0938\u093e\u092e\u093e\u091c\u093f\u0915 \u0935 \u0938\u093e\u0902\u0938\u094d\u0915\u0943\u0924\u093f\u0915 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e",
    policy_1_desc: "\u0939\u092e\u093e\u0930\u0947 \u0938\u094d\u0925\u093e\u0928\u094b\u0902 \u092a\u0930 \u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940 \u092d\u094b\u091c\u0928 \u092a\u0930\u094b\u0938\u093e \u091c\u093e\u0924\u093e \u0939\u0948.",
    policy_2_desc: "\u0938\u092d\u0940 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e\u094b\u0902 \u092e\u0947\u0902 \u0936\u0930\u093e\u092c \u092a\u0930 \u0938\u0916\u094d\u0924 \u092a\u094d\u0930\u0924\u093f\u092c\u0902\u0927 \u0939\u0948.",
    policy_3_desc: "\u0939\u0930 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e \u0915\u0947 \u0932\u093f\u090f \u092a\u093e\u0930\u0926\u0930\u094d\u0936\u0940 \u0914\u0930 \u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093f\u0924 \u092c\u0941\u0915\u093f\u0902\u0917 \u092a\u094d\u0930\u0915\u094d\u0930\u093f\u092f\u093e.",
    policies_btn: "\u0938\u092d\u0940 \u0928\u0940\u0924\u093f\u092f\u093e\u0901 \u0926\u0947\u0916\u0947\u0902", policies_btn_footer: "\u0928\u0940\u0924\u093f\u092f\u093e\u0901",
    contact_title: "\u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902",
    contact_sub: "\u0939\u092e\u0938\u0947 \u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902 \u092f\u093e \u0939\u092e\u093e\u0930\u0947 \u0938\u094d\u0925\u093e\u0928 \u0916\u094b\u091c\u0947\u0902",
    form_title: "\u0924\u094d\u0935\u0930\u093f\u0924 \u092a\u0942\u091b\u0924\u093e\u091b",
    form_name: "\u0928\u093e\u092e *",
    form_phone: "\u092b\u093c\u094b\u0928 *",
    form_event: "\u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e \u0915\u093e \u092a\u094d\u0930\u0915\u093e\u0930 *",
    form_guests: "\u092e\u0947\u0939\u092e\u093e\u0928\u094b\u0902 \u0915\u0940 \u0938\u0902\u0916\u094d\u092f\u093e *",
    form_theme: "\u0925\u0940\u092e (\u0935\u0948\u0915\u0932\u094d\u092a\u093f\u0915)",
    form_submit: "\u092a\u0942\u091b\u0924\u093e\u091b \u092d\u0947\u091c\u0947\u0902",
    social_heading: "\u091c\u0941\u0921\u093c\u0947 \u0930\u0939\u0947\u0902",
    social_sub: "\u0905\u0935\u093f\u0938\u094d\u092e\u0930\u0923\u0940\u092f \u0935\u093f\u0935\u093e\u0939 \u0915\u094d\u0937\u0923, \u0938\u091c\u093e\u0935\u091f \u092a\u094d\u0930\u0947\u0930\u0923\u093e \u0914\u0930 \u0917\u094d\u0930\u093e\u0939\u0915 \u0915\u0939\u093e\u0928\u093f\u092f\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0939\u092e\u0947\u0902 \u092b\u0949\u0932\u094b \u0915\u0930\u0947\u0902\u0964",
    footer_tagline: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 &bull; \u0932\u0949\u0928 &bull; \u0935\u093e\u0921\u093c\u0947 &bull; \u092a\u0948\u0932\u0947\u0938",
    map_tab_premium: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e", map_tab_palace: "\u092a\u0948\u0932\u0947\u0938",
    ap_hero_title: "\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u0915\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902", ap_hero_sub: "\u0939\u092e\u093e\u0930\u0940 \u0915\u0939\u093e\u0928\u0940, \u0939\u092e\u093e\u0930\u0940 \u0935\u093f\u0930\u093e\u0938\u0924",
    ap_heading: "\u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0915\u094b \u0928\u092f\u093e \u0930\u0942\u092a",
    ap_p1: "<strong>\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937</strong> \u092e\u0947\u0902 \u0939\u092e \u0930\u093e\u091c\u0917\u0941\u0930\u0941\u0928\u0917\u0930, \u092a\u0941\u0923\u0947 \u0915\u0947 \u092a\u093e\u0938 \u092a\u0939\u093e\u0921\u093c\u093f\u092f\u094b\u0902 \u0915\u0940 \u0936\u093e\u0902\u0924 \u0938\u0941\u0902\u0926\u0930\u0924\u093e \u092e\u0947\u0902 \u0905\u0938\u093e\u0927\u093e\u0930\u0923 \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0924\u0948\u092f\u093e\u0930 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964 \u0939\u092e\u093e\u0930\u0947 \u0936\u093e\u0939\u0940 \u0935\u093e\u0921\u093c\u0947, \u0932\u0949\u0928 \u0914\u0930 \u092e\u0939\u0932 \u092a\u0930\u0902\u092a\u0930\u093e \u0914\u0930 \u0906\u0927\u0941\u0928\u093f\u0915\u0924\u093e \u0915\u093e \u0938\u0941\u0930\u0947\u0916 \u092e\u093f\u0936\u094d\u0930\u0923 \u0939\u0948\u0964",
    ap_p2: "\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u092e\u0947\u0902 \u0939\u0930 \u0909\u0924\u094d\u0938\u0935 \u0938\u094c\u0902\u0926\u0930\u094d\u092f, \u0935\u093f\u0930\u093e\u0938\u0924 \u0914\u0930 \u0939\u0943\u0926\u092f\u0938\u094d\u092a\u0930\u094d\u0936\u0940 \u0915\u094d\u0937\u0923\u094b\u0902 \u0915\u094b \u0909\u091c\u093e\u0917\u0930 \u0915\u0930\u0924\u093e \u0939\u0948\u0964",
    ap_p3: "\u0939\u092e\u093e\u0930\u0940 \u0905\u0928\u0941\u092d\u0935\u0940 \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e \u0938\u092e\u0928\u094d\u0935\u092f\u0915 \u091f\u0940\u092e \u0939\u0930 \u092a\u0930\u093f\u0935\u093e\u0930 \u0915\u0947 \u0938\u093e\u0925 \u092e\u093f\u0932\u0915\u0930 \u0915\u093e\u092e \u0915\u0930\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0909\u0928\u0915\u0940 \u0926\u0943\u0937\u094d\u091f\u093f \u0915\u094b \u0938\u093e\u0915\u093e\u0930 \u0915\u0930\u0924\u0940 \u0939\u0948\u0964",
    ap_p4: "\u0939\u092e\u093e\u0930\u093e \u0935\u093f\u0936\u094d\u0935\u093e\u0938 \u0939\u0948 \u0915\u093f \u0938\u094d\u0925\u093e\u0928 \u092a\u0942\u0930\u0947 \u0909\u0924\u094d\u0938\u0935 \u0915\u093e \u092e\u093e\u0939\u094c\u0932 \u0924\u092f \u0915\u0930\u0924\u093e \u0939\u0948\u0964 \u0907\u0938\u0940\u0932\u093f\u090f \u0939\u092e\u093e\u0930\u0940 \u0939\u0930 \u0938\u0902\u092a\u0924\u094d\u0924\u093f \u090f\u0915 \u0905\u0932\u0917 \u0905\u0928\u0941\u092d\u0935 \u0926\u0947\u0924\u0940 \u0939\u0948\u0964",
    ap_why_heading: "\u0939\u092e\u0947\u0902 \u0915\u094d\u092f\u094b\u0902 \u091a\u0941\u0928\u0947\u0902",
    ap_feat1_title: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0938\u094d\u0925\u093e\u0928", ap_feat1_desc: "\u0939\u0930 \u092a\u0948\u092e\u093e\u0928\u0947 \u0915\u0947 \u0909\u0924\u094d\u0938\u0935 \u0915\u0947 \u0932\u093f\u090f \u091a\u093e\u0930 \u0905\u0932\u0917 \u092a\u094d\u0930\u0915\u093e\u0930 \u0915\u0947 \u0938\u094d\u0925\u093e\u0928.",
    ap_feat2_title: "\u092e\u0928\u094b\u0930\u092e \u0938\u094d\u0925\u093e\u0928", ap_feat2_desc: "\u0930\u093e\u091c\u0917\u0941\u0930\u0941\u0928\u0917\u0930 \u0915\u0947 \u092a\u093e\u0938 \u092a\u0939\u093e\u0921\u093c\u093f\u092f\u094b\u0902 \u092e\u0947\u0902, \u092a\u094d\u0930\u093e\u0915\u0943\u0924\u093f\u0915 \u0938\u094c\u0902\u0926\u0930\u094d\u092f \u0938\u0947 \u0918\u093f\u0930\u093e \u0939\u0941\u0906.",
    ap_feat3_title: "\u092a\u0930\u093f\u0935\u093e\u0930\u094b\u0902 \u0915\u093e \u0935\u093f\u0936\u094d\u0935\u093e\u0938", ap_feat3_desc: "\u0938\u0948\u0915\u0921\u093c\u094b\u0902 \u092a\u0930\u093f\u0935\u093e\u0930\u094b\u0902 \u0928\u0947 \u0939\u092e\u093e\u0930\u0947 \u0938\u093e\u0925 \u0905\u092a\u0928\u0947 \u0905\u0928\u092e\u094b\u0932 \u092a\u0932 \u092e\u0928\u093e\u090f \u0939\u0948\u0902.",
    ap_feat4_title: "\u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940 \u0935 \u0936\u0930\u093e\u092c \u092c\u0902\u0926\u0940", ap_feat4_desc: "\u0938\u092d\u0940 \u0909\u0924\u094d\u0938\u0935\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0938\u094d\u0935\u091a\u094d\u091b \u0914\u0930 \u092a\u0930\u093f\u0935\u093e\u0930-\u0938\u094d\u0928\u0947\u0939\u0940 \u0935\u093e\u0924\u093e\u0935\u0930\u0923.",
    ap_cta: "\u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902",
    vp_hero_title: "\u0939\u092e\u093e\u0930\u0947 \u0938\u094d\u0925\u093e\u0928", vp_hero_sub: "\u0905\u092a\u0928\u0947 \u0909\u0924\u094d\u0938\u0935 \u0915\u0947 \u0932\u093f\u090f \u0938\u0939\u0940 \u0938\u094d\u0925\u093e\u0928 \u091a\u0941\u0928\u0947\u0902",
    vc_palace_desc: "\u0939\u092e\u093e\u0930\u0947 \u0936\u093e\u0939\u0940 \u092a\u0948\u0932\u0947\u0938 \u092e\u0947\u0902 \u0936\u093e\u0939\u0940 \u0938\u094d\u0935\u093e\u0917\u0924 \u0938\u092e\u093e\u0930\u094b\u0939 \u0915\u093e \u0905\u0928\u0941\u092d\u0935 \u0915\u0930\u0947\u0902. \u0915\u094d\u0937\u092e\u0924\u093e: 1200 \u092e\u0947\u0939\u092e\u093e\u0928.",
    vc_wada_desc: "\u092a\u0930\u0902\u092a\u0930\u093e\u0917\u0924 \u0935\u093e\u0921\u093c\u0947 \u092e\u0947\u0902 \u092e\u0939\u093e\u0930\u093e\u0937\u094d\u091f\u094d\u0930\u0940\u092f \u0938\u094d\u0925\u093e\u092a\u0924\u094d\u092f\u0915\u0932\u093e \u0915\u093e \u0905\u0928\u0941\u092d\u0935. \u0915\u094d\u0937\u092e\u0924\u093e: 500 \u092e\u0947\u0939\u092e\u093e\u0928.",
    vc_lawns_desc: "\u0938\u0902\u0917\u0940\u0924, \u0939\u0932\u094d\u0926\u0940 \u0914\u0930 \u0936\u093e\u0939\u0940 \u0935\u093f\u0935\u093e\u0939 \u0915\u0947 \u0932\u093f\u090f \u0916\u0941\u0932\u0947 \u0906\u0938\u092e\u093e\u0928 \u0915\u0947 \u0928\u0940\u091a\u0947 \u0932\u0949\u0928. \u0915\u094d\u0937\u092e\u0924\u093e: 1500 \u092e\u0947\u0939\u092e\u093e\u0928.",
    vc_hills_desc: "\u091c\u093e\u0926\u0942\u0908 \u0921\u0947\u0938\u094d\u091f\u093f\u0928\u0947\u0936\u0928 \u0935\u0947\u0921\u093f\u0902\u0917 \u0915\u0947 \u0932\u093f\u090f \u092a\u094d\u0930\u0915\u0943\u0924\u093f \u0915\u0947 \u092c\u0940\u091a \u0936\u093e\u0939\u0940 \u0938\u094d\u0925\u093e\u0928. \u0915\u094d\u0937\u092e\u0924\u093e: 800 \u092e\u0947\u0939\u092e\u093e\u0928.",
    gp_hero_title: "\u0917\u0948\u0932\u0930\u0940", gp_hero_sub: "\u0939\u092e\u0947\u0936\u093e \u092f\u093e\u0926 \u0930\u0939\u0928\u0947 \u0935\u093e\u0932\u0947 \u092a\u0932",
    gp_heading: "\u0939\u092e\u093e\u0930\u0947 \u0938\u094d\u0925\u093e\u0928 \u0914\u0930 \u0909\u0924\u094d\u0938\u0935",
    gp_insta_heading: "\u0939\u092e\u093e\u0930\u0947 \u0907\u0902\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e \u0938\u0947",
    gp_insta_follow: "\u0907\u0902\u0938\u094d\u091f\u093e\u0917\u094d\u0930\u093e\u092e \u092a\u0930 \u0939\u092e\u093e\u0930\u0940 \u092f\u093e\u0924\u094d\u0930\u093e \u092b\u0949\u0932\u094b \u0915\u0930\u0947\u0902",
    gm_pill: "\u0915\u094d\u092f\u0941\u0930\u0947\u091f\u0947\u0921 \u0935\u093f\u091c\u0941\u0905\u0932 \u091c\u0930\u094d\u0928\u0932",
    gm_stat1: "\u0935\u0947\u0928\u094d\u092f\u0942 \u0915\u0940 \u0935\u093f\u0936\u093f\u0937\u094d\u091f \u0936\u0948\u0932\u093f\u092f\u093e\u0902",
    gm_stat2: "\u0917\u0947\u0938\u094d\u091f \u0915\u0948\u092a\u0947\u0938\u093f\u091f\u0940 \u0907\u0935\u0947\u0902\u091f\u094d\u0938",
    gm_stat3: "\u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0907\u0928-\u0939\u093e\u0909\u0938 \u0905\u0928\u0941\u092d\u0935",
    gm_heading: "\u0939\u0930 \u0938\u0947\u091f\u093f\u0902\u0917 \u092e\u0947\u0902 \u091c\u0936\u094d\u0928",
    gm_lead: "\u0935\u093e\u0921\u093e, \u092a\u0948\u0932\u0947\u0938, \u0939\u093f\u0932\u094d\u0938 \u0914\u0930 \u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0932\u0949\u0928\u094d\u0938 \u092e\u0947\u0902 \u0915\u094d\u0930\u0941\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u0938\u094d\u0925\u0932\u094b\u0902 \u0915\u093e \u0915\u094d\u092f\u0941\u0930\u0947\u091f\u0947\u0921 \u0935\u093f\u091c\u0941\u0905\u0932 \u0926\u0943\u0936\u094d\u092f\u0926\u0930\u094d\u0936\u0928.",
    gr_heading: "\u0917\u0942\u0917\u0932 \u0930\u093f\u0935\u094d\u092f\u0942\u091c",
    gr_kicker: "\u0917\u0942\u0917\u0932 \u092e\u0948\u092a\u094d\u0938 \u0930\u0947\u091f\u093f\u0902\u0917",
    gr_meta1: "\u0915\u094d\u0930\u0941\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 \u092a\u094d\u0930\u0940\u092e\u093f\u092f\u092e \u0932\u0949\u0928\u094d\u0938 \u0917\u0942\u0917\u0932 \u092e\u0948\u092a\u094d\u0938 \u092a\u0930 \u0935\u0947\u0921\u093f\u0902\u0917 \u0935\u0947\u0928\u094d\u092f\u0942 \u0915\u0947 \u0930\u0942\u092a \u092e\u0947\u0902 \u0926\u0930\u094d\u091c \u0939\u0948.",
    gr_meta2: "\u0917\u0942\u0917\u0932 \u092e\u0948\u092a\u094d\u0938 \u092a\u0930 \u0928\u090f \u0930\u093f\u0935\u094d\u092f\u0942\u091c, \u0926\u093f\u0936\u093e\u090f\u0902 \u0914\u0930 \u092b\u094b\u091f\u094b\u091c \u0926\u0947\u0916\u0947\u0902.",
    gr_btn_maps: "\u0917\u0942\u0917\u0932 \u092e\u0948\u092a\u094d\u0938 \u092a\u0930 \u0926\u0947\u0916\u0947\u0902",
    gr_btn_read: "\u0930\u093f\u0935\u094d\u092f\u0942\u091c \u092a\u0922\u093c\u0947\u0902",
    gr_profile: "\u092c\u093f\u091c\u093c\u0928\u0947\u0938 \u092a\u094d\u0930\u094b\u092b\u093e\u0907\u0932",
    gr_label_category: "\u0935\u0947\u0928\u094d\u092f\u0942 \u0915\u0948\u091f\u0947\u0917\u0930\u0940",
    gr_val_category: "\u0935\u0947\u0921\u093f\u0902\u0917 \u0935\u0947\u0928\u094d\u092f\u0942",
    gr_label_location: "\u0932\u094b\u0915\u0947\u0936\u0928",
    gr_label_hours: "\u0935\u094d\u092f\u0935\u0938\u093e\u092f\u093f\u0915 \u0938\u092e\u092f",
    gr_val_hours: "\u0917\u0942\u0917\u0932 \u092e\u0948\u092a\u094d\u0938 \u0932\u093f\u0938\u094d\u091f\u093f\u0902\u0917 \u0935\u0930\u094d\u0924\u092e\u093e\u0928 \u092e\u0947\u0902 24 \u0918\u0902\u091f\u0947 \u0916\u0941\u0932\u0940 \u0926\u093f\u0916\u093e\u0924\u0940 \u0939\u0948.",
    cp_locations: "\u0939\u092e\u093e\u0930\u0947 \u0938\u094d\u0925\u093e\u0928",
    cp_hero_sub: "स्थल भ्रमण, आयोजन योजना और तिथि उपलब्धता के लिए हमारी टीम से संपर्क करें।",
    cp_consultation_kicker: "इवेंट कंसल्टेशन",
    cp_consultation_title: "अपना समारोह स्पष्टता के साथ प्लान करें",
    cp_consultation_intro: "इवेंट का प्रकार और मेहमानों की संख्या साझा करें, हम सही स्थल चुनने में आपकी मदद करेंगे।",
    cp_action_plan: "अपना इवेंट प्लान करें",
    cp_action_whatsapp: "हमसे सीधे WhatsApp पर जुड़ें",
    cp_action_touch: "संपर्क करें",
    cp_action_calltime: "सुबह 9 से शाम 6 बजे के बीच कॉल करें",
    cp_label_phone: "फोन",
    cp_label_email: "ईमेल",
    cp_label_address: "पता",
    cp_label_timings: "कार्यालय समय",
    cp_label_instagram: "इंस्टाग्राम",
    cp_label_maps: "गूगल मैप्स",
    cp_view_map: "लोकेशन मैप देखें",
    cp_form_name: "नाम",
    cp_form_phone: "संपर्क नंबर",
    cp_form_email: "ईमेल",
    cp_form_event: "इवेंट का प्रकार",
    cp_form_guests: "मेहमानों की संख्या",
    cp_form_theme: "थीम / डेकोर पसंद",
    cp_form_message: "अतिरिक्त विवरण",
    cp_form_submit: "उपलब्धता जांचें",
    cp_form_success: "धन्यवाद। हमारी टीम जल्द ही आपसे संपर्क करेगी।",
    pp_hero_title: "\u0939\u092e\u093e\u0930\u0940 \u0928\u0940\u0924\u093f\u092f\u093e\u0901", pp_hero_sub: "\u092a\u093e\u0930\u0926\u0930\u094d\u0936\u0940, \u0928\u094d\u092f\u093e\u092f\u094d\u092f \u0914\u0930 \u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093f\u0924",
    pp_booking_title: "\u092c\u0941\u0915\u093f\u0902\u0917 \u0914\u0930 \u0906\u0930\u0915\u094d\u0937\u0923",
    pp_b1: "\u0905\u0917\u094d\u0930\u093f\u092e \u092d\u0941\u0917\u0924\u093e\u0928 \u0914\u0930 \u0939\u0938\u094d\u0924\u093e\u0915\u094d\u0937\u0930\u093f\u0924 \u0938\u092e\u091d\u094c\u0924\u0947 \u0915\u0947 \u092c\u093e\u0926 \u0939\u0940 \u0938\u094d\u0925\u093e\u0928 \u092c\u0941\u0915\u093f\u0902\u0917 \u0928\u093f\u0936\u094d\u091a\u093f\u0924 \u0939\u094b\u0924\u0940 \u0939\u0948.",
    pp_b2: "\u0924\u093e\u0930\u0940\u0916 \u0928\u093f\u0936\u094d\u091a\u093f\u0924 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0928\u094d\u092f\u0942\u0928\u0924\u092e 50% \u0905\u0917\u094d\u0930\u093f\u092e \u092d\u0941\u0917\u0924\u093e\u0928 \u0906\u0935\u0936\u094d\u092f\u0915 \u0939\u0948.",
    pp_b3: "\u092c\u0941\u0915\u093f\u0902\u0917 \u0924\u093f\u0925\u093f\u092f\u093e\u0901 \u0932\u093f\u0916\u093f\u0924 \u0938\u0939\u092e\u0924\u093f \u0915\u0947 \u092c\u093f\u0928\u093e \u0905\u0928\u094d\u092f \u092a\u0915\u094d\u0937\u094b\u0902 \u0915\u094b \u0939\u0938\u094d\u0924\u093e\u0902\u0924\u0930\u093f\u0924 \u0928\u0939\u0940\u0902 \u0915\u0940 \u091c\u093e \u0938\u0915\u0924\u0940\u0902.",
    pp_b4: "\u0905\u0917\u094d\u0930\u093f\u092e \u092d\u0941\u0917\u0924\u093e\u0928 \u0915\u0947 \u092c\u093f\u0928\u093e 7 \u0926\u093f\u0928\u094b\u0902 \u0915\u0947 \u092c\u093e\u0926 \u0905\u0938\u094d\u0925\u093e\u092f\u0940 \u0906\u0930\u0915\u094d\u0937\u0923 \u0930\u0926\u094d\u0926 \u0939\u094b \u091c\u093e\u0924\u093e \u0939\u0948.",
    pp_b5: "\u0938\u092d\u0940 \u092c\u0941\u0915\u093f\u0902\u0917 \u092a\u0939\u0932\u0947 \u0906\u0913 \u092a\u0939\u0932\u0947 \u092a\u093e\u0913 \u0915\u0947 \u0906\u0927\u093e\u0930 \u092a\u0930 \u0939\u094b\u0924\u0940 \u0939\u0948\u0902.",
    pp_payment_title: "\u092d\u0941\u0917\u0924\u093e\u0928 \u0936\u0930\u094d\u0924\u0947\u0902",
    pp_pay1: "\u0936\u0947\u0937 \u0930\u093e\u0936\u093f \u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e \u0938\u0947 \u0915\u092e \u0938\u0947 \u0915\u092e 15 \u0926\u093f\u0928 \u092a\u0939\u0932\u0947 \u091a\u0941\u0915\u093e\u0928\u0940 \u091c\u093e\u0928\u0940 \u091a\u093e\u0939\u093f\u090f.",
    pp_pay2: "\u092c\u0948\u0902\u0915 \u091f\u094d\u0930\u093e\u0902\u0938\u092b\u0930, UPI \u092f\u093e \u091a\u0947\u0915 \u0926\u094d\u0935\u093e\u0930\u093e \u092d\u0941\u0917\u0924\u093e\u0928 \u0915\u093f\u092f\u093e \u091c\u093e \u0938\u0915\u0924\u093e \u0939\u0948.",
    pp_pay3: "\u092c\u0941\u0915\u093f\u0902\u0917 \u0915\u0947 \u092c\u093e\u0926 \u0905\u0924\u093f\u0930\u093f\u0915\u094d\u0924 \u0938\u0947\u0935\u093e\u0913\u0902 \u092f\u093e \u092c\u0926\u0932\u093e\u0935\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0905\u0932\u0917 \u0938\u0947 \u092c\u093f\u0932 \u0915\u093f\u092f\u093e \u091c\u093e\u090f\u0917\u093e.",
    pp_pay4: "GST \u0914\u0930 \u0932\u093e\u0917\u0942 \u0915\u0930 \u0938\u0930\u0915\u093e\u0930\u0940 \u0928\u093f\u092f\u092e\u094b\u0902 \u0915\u0947 \u0905\u0928\u0941\u0938\u093e\u0930 \u0932\u0917\u093e\u090f \u091c\u093e\u090f\u0902\u0917\u0947.",
    pp_rules_title: "\u0938\u094d\u0925\u093e\u0928 \u0928\u093f\u092f\u092e \u0914\u0930 \u0926\u093f\u0936\u093e\u0928\u093f\u0930\u094d\u0926\u0947\u0936",
    pp_r1: "\u0915\u0943\u0937\u094d\u0923\u092a\u093f\u0902\u0917\u093e\u0915\u094d\u0937 <strong>\u0936\u0941\u0926\u094d\u0927 \u0936\u093e\u0915\u093e\u0939\u093e\u0930\u0940</strong> \u0938\u094d\u0925\u093e\u0928 \u0939\u0948\u0964 \u092e\u093e\u0902\u0938\u093e\u0939\u093e\u0930 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0928\u0939\u0940\u0902 \u0939\u0948.",
    pp_r2: "\u0939\u092e\u093e\u0930\u0947 \u0915\u093f\u0938\u0940 \u092d\u0940 \u092a\u0930\u093f\u0938\u0930 \u092e\u0947\u0902 <strong>\u0936\u0930\u093e\u092c</strong> \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0928\u0939\u0940\u0902 \u0939\u0948.",
    pp_r3: "\u092a\u091f\u093e\u0916\u0947 \u092f\u093e \u0924\u0947\u091c \u0906\u0935\u093e\u091c \u0935\u093e\u0932\u0947 \u092a\u093e\u092f\u0930\u094b\u091f\u0947\u0915\u094d\u0928\u093f\u0915\u094d\u0938 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0928\u0939\u0940\u0902 \u0939\u0948.",
    pp_r4: "\u0928\u093f\u0930\u094d\u0927\u093e\u0930\u093f\u0924 \u0938\u092e\u092f \u092a\u0930 \u0938\u094d\u0925\u093e\u0928 \u0916\u093e\u0932\u0940 \u0915\u0930\u0928\u093e \u0939\u094b\u0917\u093e\u0964 \u0913\u0935\u0930\u091f\u093e\u0907\u092e \u0936\u0941\u0932\u094d\u0915 \u0932\u093e\u0917\u0942 \u0939\u094b \u0938\u0915\u0924\u093e \u0939\u0948.",
    pp_r5: "\u0915\u093e\u0930\u094d\u092f\u0915\u094d\u0930\u092e \u0915\u0947 \u0926\u094c\u0930\u093e\u0928 \u0938\u094d\u0925\u093e\u0928 \u0915\u0940 \u0938\u0902\u092a\u0924\u094d\u0924\u093f \u0915\u094b \u0939\u0941\u0908 \u0915\u094b\u0908 \u092d\u0940 \u0915\u094d\u0937\u0924\u093f \u092e\u0947\u0939\u092e\u093e\u0928\u094b\u0902 \u0915\u0940 \u091c\u093f\u092e\u094d\u092e\u0947\u0926\u093e\u0930\u0940 \u0939\u094b\u0917\u0940.",
    pp_r6: "\u092c\u093e\u0939\u0930\u0940 \u0915\u0948\u091f\u0930\u0930\u094d\u0938 \u0915\u0940 \u0905\u0928\u0941\u092e\u0924\u093f \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0939\u092e\u093e\u0930\u0940 \u0916\u0941\u0926 \u0915\u0940 \u0915\u0948\u091f\u0930\u093f\u0902\u0917 \u0938\u0947\u0935\u093e \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948.",
    pp_r7: "\u0938\u0902\u0917\u0940\u0924 \u0914\u0930 DJ \u0938\u093f\u0938\u094d\u091f\u092e \u0938\u094d\u0925\u093e\u0928\u0940\u092f \u0927\u094d\u0935\u0928\u093f \u0928\u093f\u092f\u092e\u094b\u0902 \u0915\u093e \u092a\u093e\u0932\u0928 \u0915\u0930\u0947\u0902.",
    pp_cancel_title: "\u0930\u0926\u094d\u0926 \u0928\u0940\u0924\u093f",
    pp_c1: "60+ \u0926\u093f\u0928 \u092a\u0939\u0932\u0947 \u0930\u0926\u094d\u0926: \u0905\u0917\u094d\u0930\u093f\u092e \u0915\u093e 70% \u0935\u093e\u092a\u0938\u0940.",
    pp_c2: "30-60 \u0926\u093f\u0928 \u092a\u0939\u0932\u0947 \u0930\u0926\u094d\u0926: \u0905\u0917\u094d\u0930\u093f\u092e \u0915\u093e 40% \u0935\u093e\u092a\u0938\u0940.",
    pp_c3: "30 \u0926\u093f\u0928\u094b\u0902 \u0915\u0947 \u0905\u0902\u0926\u0930: \u0915\u094b\u0908 \u0935\u093e\u092a\u0938\u0940 \u0928\u0939\u0940\u0902.",
    pp_c4: "\u0924\u093f\u0925\u093f \u092a\u0930\u093f\u0935\u0930\u094d\u0924\u0928 \u0909\u092a\u0932\u092c\u094d\u0927\u0924\u093e \u092a\u0930 \u0928\u093f\u0930\u094d\u092d\u0930 \u0915\u0930\u0924\u093e \u0939\u0948 \u0914\u0930 \u092a\u0941\u0928\u0930\u094d\u0928\u093f\u0927\u093e\u0930\u0923 \u0936\u0941\u0932\u094d\u0915 \u0932\u0917 \u0938\u0915\u0924\u093e \u0939\u0948.",
    pp_cta: "\u092a\u094d\u0930\u0936\u094d\u0928 \u0939\u0948\u0902? \u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902"
  }
};

var staticTextTranslations = {
  mr: {
    "Plan Your Event": "तुमचा कार्यक्रम नियोजित करा",
    "Get in Touch": "संपर्क साधा",
    "Enquiry Form": "चौकशी फॉर्म",
    "Venue Overview": "स्थळाचा आढावा",
    "Ideal Event Format": "योग्य कार्यक्रम स्वरूप",
    "Ideal Event Formats": "योग्य कार्यक्रम स्वरूप",
    "Events Hosted Across The Venue": "या स्थळी होणारे कार्यक्रम",
    "Facilities Included": "समाविष्ट सुविधा",
    "Catering Policy": "केटरिंग धोरण",
    "Decor And Setup": "सजावट आणि मांडणी",
    "Gallery": "गॅलरी",
    "All": "सर्व",
    "Venue": "स्थळ",
    "Wedding": "विवाह",
    "Decor": "सजावट",
    "Destination weddings for limited guests in a scenic hill setting": "निसर्गरम्य डोंगराळ वातावरणात मर्यादित पाहुण्यांसाठी डेस्टिनेशन विवाह",
    "Heritage celebrations with an intimate and traditional guest scale": "जिव्हाळ्याच्या पारंपरिक पाहुणा स्वरूपासह वारसा उत्सव",
    "Grand weddings and celebrations with full-scale event capacity": "मोठ्या प्रमाणात कार्यक्रम क्षमतेसह भव्य विवाह आणि उत्सव",
    "Grand weddings and receptions with a premium open-air scale": "प्रिमियम खुल्या वातावरणात भव्य विवाह आणि रिसेप्शन",
    "Seating Capacity": "आसन क्षमता",
    "Floating Capacity": "फ्लोटिंग क्षमता",
    "Ideal For": "योग्य",
    "Also Suited For": "तसेच योग्य",
    "Guest Format": "पाहुणा स्वरूप",
    "Limited Guests": "मर्यादित पाहुणे",
    "Few Guests": "कमी पाहुणे",
    "Weddings": "विवाह",
    "Engagement ceremonies": "साखरपुडा समारंभ",
    "Reception": "रिसेप्शन",
    "Sangeet": "संगीत",
    "Grand Weddings": "भव्य विवाह",
    "Traditional Celebrations": "पारंपरिक समारंभ",
    "Birthday Celebrations": "वाढदिवस समारंभ",
    "Baby Shower": "बेबी शॉवर",
    "Traditional Photoshoots": "पारंपरिक फोटोशूट",
    "Engagement with few guests": "कमी पाहुण्यांसह साखरपुडा",
    "Wedding with few guests": "कमी पाहुण्यांसह विवाह",
    "Sangeet with few guests": "कमी पाहुण्यांसह संगीत",
    "Non-AC with fans and coolers": "नॉन-एसी, फॅन आणि कूलरसह",
    "Car parking available": "कार पार्किंग उपलब्ध",
    "Bike parking available": "बाईक पार्किंग उपलब्ध",
    "Power backup available": "पॉवर बॅकअप उपलब्ध",
    "Sound system available": "साउंड सिस्टीम उपलब्ध",
    "Lighting system available": "लाइटिंग सिस्टीम उपलब्ध",
    "Stage setup with decoration and lights": "सजावट आणि लाईटसह स्टेज सेटअप",
    "Washrooms available": "वॉशरूम उपलब्ध",
    "Security available": "सुरक्षा उपलब्ध",
    "Any menu is allowed without non-veg and alcohol": "नॉन-व्हेज आणि मद्याशिवाय कोणतेही मेनू चालतील",
    "Fixed in-house decoration is available for this venue.": "या स्थळासाठी निश्चित इन-हाऊस सजावट उपलब्ध आहे.",
    "Customized decor can be arranged on request at additional cost.": "अतिरिक्त खर्चात विनंतीनुसार कस्टमाइज्ड सजावट करता येईल.",
    "Connect with our team for availability, venue walkthroughs, and event planning support.": "उपलब्धता, स्थळ पाहणी आणि कार्यक्रम नियोजनासाठी आमच्या टीमशी संपर्क करा.",
    "Reach out for date checks, venue visits, and planning support for high-capacity wedding and celebration formats.": "उच्च क्षमतेच्या विवाह आणि समारंभांसाठी तारीख तपासणी, स्थळ भेट आणि नियोजन सहाय्यासाठी संपर्क करा.",
    "Reach out for a heritage-style celebration plan, guest layout guidance, and date availability for Krushnpingaksh Wada.": "Krushnpingaksh Wada साठी हेरिटेज शैलीचा आराखडा, पाहुणा लेआउट मार्गदर्शन आणि तारीख उपलब्धतेसाठी संपर्क करा.",
    "Speak with our team to explore the right layout, decor direction, and guest plan for a destination-style celebration.": "डेस्टिनेशन शैलीतील समारंभासाठी योग्य लेआउट, सजावट दिशा आणि पाहुणा आराखड्यासाठी आमच्या टीमशी बोला.",
    "Only vegetarian food is permitted": "फक्त शाकाहारी अन्नाला परवानगी आहे",
    "Outside catering is allowed": "बाहेरील केटरिंगला परवानगी आहे",
    "Buffet is available as per caterers": "केटरर्सनुसार बफे उपलब्ध आहे",
    "Table service is available": "टेबल सेवा उपलब्ध आहे",
    "No plated service": "प्लेटेड सेवा नाही",
    "Event Planning Assistance": "कार्यक्रम नियोजन सहाय्य",
    "Plan Your Event With Us": "आमच्यासोबत तुमचा कार्यक्रम ठरवा",
    "Royal Venue": "रॉयल स्थळ",
    "Heritage Venue": "वारसा स्थळ",
    "Premium Venue": "प्रिमियम स्थळ",
    "Signature Venue": "सिग्नेचर स्थळ",
    "Seating 1000-1500": "आसन 1000-1500",
    "Floating 1500": "फ्लोटिंग 1500",
    "Grand Celebrations": "भव्य उत्सव",
    "Seating 300": "आसन 300",
    "Floating 450": "फ्लोटिंग 450",
    "Intimate Functions": "जवळच्या समारंभांसाठी",
    "Open-Air Format": "ओपन-एअर स्वरूप",
    "Seating 500": "आसन 500",
    "Floating 700": "फ्लोटिंग 700",
    "Hilltop Setting": "डोंगरमाथ्यावरील ठिकाण",
    "Need help choosing the right venue?": "योग्य स्थळ निवडण्यासाठी मदत हवी आहे?",
    "Office hours available on contact page": "कार्यालयीन वेळ संपर्क पानावर उपलब्ध",
    "Curated Visual Journal": "निवडक दृश्य प्रवास",
    "Distinct Venue Styles": "वेगवेगळी स्थळ शैली",
    "Guest Capacity Events": "पाहुणा क्षमता कार्यक्रम",
    "Premium In-House Experience": "प्रीमियम इन-हाऊस अनुभव",
    "Celebrations Across Every Setting": "प्रत्येक स्थळातील उत्सव",
    "Google Reviews": "Google अभिप्राय",
    "Google Maps Rating": "Google Maps रेटिंग",
    "View on Google Maps": "Google Maps वर पहा",
    "Read Reviews": "अभिप्राय वाचा",
    "Business Profile": "व्यवसाय प्रोफाइल",
    "Venue Category": "स्थळ श्रेणी",
    "Wedding venue": "विवाह स्थळ",
    "Location": "स्थान",
    "Business Hours": "व्यवसाय वेळ",
    "Signature Moments": "सिग्नेचर क्षण",
    "Open-Air Venue": "ओपन-एअर स्थळ",
    "Grand Venue": "भव्य स्थळ",
    "Decor Ambience": "सजावटीचे वातावरण",
    "Destination Setting": "डेस्टिनेशन सेटिंग",
    "Ceremony View": "समारंभ दृश्य",
    "Event Details": "कार्यक्रम तपशील",
    "Royal event styling with a warm, elevated atmosphere": "उबदार आणि एलिव्हेटेड वातावरणातील रॉयल कार्यक्रम सजावट",
    "Krushnpingaksh Wada for intimate and traditional celebrations": "जवळच्या आणि पारंपरिक समारंभांसाठी Krushnpingaksh Wada",
    "Premium Lawns for large-format weddings and receptions": "मोठ्या प्रमाणातील विवाह आणि रिसेप्शनसाठी Premium Lawns",
    "Krushnpingaksh Palace for wedding scale and visual impact": "भव्य विवाह प्रमाण आणि दृश्य प्रभावासाठी Krushnpingaksh Palace",
    "Fixed in-house decoration with premium event presentation": "प्रीमियम कार्यक्रम सादरीकरणासह निश्चित इन-हाऊस सजावट",
    "Krushnpingaksh Hills for limited-guest destination weddings": "मर्यादित पाहुण्यांच्या डेस्टिनेशन विवाहांसाठी Krushnpingaksh Hills",
    "Elegant setups for weddings, engagements, and receptions": "विवाह, साखरपुडा आणि रिसेप्शनसाठी आकर्षक मांडणी",
    "Refined floral and stage styling across venue formats": "विविध स्थळ स्वरूपांत उत्कृष्ट फ्लोरल आणि स्टेज स्टायलिंग",
    "Guest Reviews on Google": "Google वरील पाहुण्यांचे अभिप्राय",
    "Open Google Maps": "Google Maps उघडा",
    "Read More Reviews": "अधिक अभिप्राय वाचा",
    "Your full name": "तुमचे पूर्ण नाव",
    "+91 XXXXX XXXXX": "+91 XXXXX XXXXX",
    "Select": "निवडा",
    "Marriage": "लग्न",
    "Engagement": "साखरपुडा",
    "Birthday Celebration": "वाढदिवस समारंभ",
    "Babyshower": "बेबीशॉवर",
    "Stay": "स्टे",
    "Family Outing": "कौटुंबिक सहल",
    "Social Gathering": "सामाजिक मेळावा",
    "Up to 150": "150 पर्यंत",
    "150 - 300": "150 - 300",
    "300 - 500": "300 - 500",
    "500 - 1000": "500 - 1000",
    "1000 - 1500": "1000 - 1500",
    "Traditional, floral, royal, minimal...": "पारंपरिक, फ्लोरल, रॉयल, मिनिमल...",
    "Share venue preference, expected dates, or anything else we should know.": "स्थळाची पसंती, अपेक्षित तारीखा किंवा इतर माहिती सांगा."
  },
  hi: {
    "Plan Your Event": "अपना इवेंट प्लान करें",
    "Get in Touch": "संपर्क करें",
    "Enquiry Form": "पूछताछ फॉर्म",
    "Venue Overview": "वेन्यू अवलोकन",
    "Ideal Event Format": "उपयुक्त इवेंट फॉर्मेट",
    "Ideal Event Formats": "उपयुक्त इवेंट फॉर्मेट",
    "Events Hosted Across The Venue": "इस वेन्यू में आयोजित कार्यक्रम",
    "Facilities Included": "शामिल सुविधाएं",
    "Catering Policy": "कैटरिंग नीति",
    "Decor And Setup": "डेकोर और सेटअप",
    "Gallery": "गैलरी",
    "All": "सभी",
    "Venue": "वेन्यू",
    "Wedding": "विवाह",
    "Decor": "डेकोर",
    "Destination weddings for limited guests in a scenic hill setting": "सुंदर पहाड़ी वातावरण में सीमित मेहमानों के लिए डेस्टिनेशन वेडिंग",
    "Heritage celebrations with an intimate and traditional guest scale": "पारंपरिक और आत्मीय मेहमान पैमाने के साथ हेरिटेज समारोह",
    "Grand weddings and celebrations with full-scale event capacity": "पूर्ण क्षमता के साथ भव्य शादी और समारोह",
    "Grand weddings and receptions with a premium open-air scale": "प्रीमियम ओपन-एयर स्केल में भव्य शादी और रिसेप्शन",
    "Seating Capacity": "बैठने की क्षमता",
    "Floating Capacity": "फ्लोटिंग क्षमता",
    "Ideal For": "उपयुक्त",
    "Also Suited For": "इसके लिए भी उपयुक्त",
    "Guest Format": "मेहमान स्वरूप",
    "Limited Guests": "सीमित मेहमान",
    "Few Guests": "कम मेहमान",
    "Weddings": "शादियां",
    "Engagement ceremonies": "सगाई समारोह",
    "Reception": "रिसेप्शन",
    "Sangeet": "संगीत",
    "Grand Weddings": "भव्य शादियां",
    "Traditional Celebrations": "पारंपरिक समारोह",
    "Birthday Celebrations": "जन्मदिन समारोह",
    "Baby Shower": "बेबी शॉवर",
    "Traditional Photoshoots": "पारंपरिक फोटोशूट",
    "Engagement with few guests": "कम मेहमानों के साथ सगाई",
    "Wedding with few guests": "कम मेहमानों के साथ शादी",
    "Sangeet with few guests": "कम मेहमानों के साथ संगीत",
    "Non-AC with fans and coolers": "नॉन-एसी, पंखे और कूलर सहित",
    "Car parking available": "कार पार्किंग उपलब्ध",
    "Bike parking available": "बाइक पार्किंग उपलब्ध",
    "Power backup available": "पावर बैकअप उपलब्ध",
    "Sound system available": "साउंड सिस्टम उपलब्ध",
    "Lighting system available": "लाइटिंग सिस्टम उपलब्ध",
    "Stage setup with decoration and lights": "डेकोरेशन और लाइट्स सहित स्टेज सेटअप",
    "Washrooms available": "वॉशरूम उपलब्ध",
    "Security available": "सुरक्षा उपलब्ध",
    "Any menu is allowed without non-veg and alcohol": "नॉन-वेज और शराब के बिना कोई भी मेनू स्वीकार्य है",
    "Fixed in-house decoration is available for this venue.": "इस वेन्यू के लिए फिक्स्ड इन-हाउस डेकोरेशन उपलब्ध है।",
    "Customized decor can be arranged on request at additional cost.": "अतिरिक्त लागत पर अनुरोध अनुसार कस्टम डेकोर की व्यवस्था हो सकती है।",
    "Connect with our team for availability, venue walkthroughs, and event planning support.": "उपलब्धता, वेन्यू वॉकथ्रू और इवेंट प्लानिंग सपोर्ट के लिए हमारी टीम से जुड़ें।",
    "Reach out for date checks, venue visits, and planning support for high-capacity wedding and celebration formats.": "हाई-कैपेसिटी शादी और समारोह के लिए तारीख जांच, वेन्यू विजिट और प्लानिंग सपोर्ट हेतु संपर्क करें।",
    "Reach out for a heritage-style celebration plan, guest layout guidance, and date availability for Krushnpingaksh Wada.": "Krushnpingaksh Wada के लिए हेरिटेज-स्टाइल समारोह योजना, गेस्ट लेआउट मार्गदर्शन और तिथि उपलब्धता हेतु संपर्क करें।",
    "Speak with our team to explore the right layout, decor direction, and guest plan for a destination-style celebration.": "डेस्टिनेशन-स्टाइल समारोह के लिए सही लेआउट, डेकोर दिशा और गेस्ट प्लान हेतु हमारी टीम से बात करें।",
    "Only vegetarian food is permitted": "केवल शाकाहारी भोजन की अनुमति है",
    "Outside catering is allowed": "बाहरी कैटरिंग की अनुमति है",
    "Buffet is available as per caterers": "कैटरर के अनुसार बुफे उपलब्ध है",
    "Table service is available": "टेबल सेवा उपलब्ध है",
    "No plated service": "प्लेटेड सेवा उपलब्ध नहीं",
    "Event Planning Assistance": "इवेंट प्लानिंग सहायता",
    "Plan Your Event With Us": "हमारे साथ अपना इवेंट प्लान करें",
    "Royal Venue": "रॉयल वेन्यू",
    "Heritage Venue": "हेरिटेज वेन्यू",
    "Premium Venue": "प्रीमियम वेन्यू",
    "Signature Venue": "सिग्नेचर वेन्यू",
    "Seating 1000-1500": "सीटिंग 1000-1500",
    "Floating 1500": "फ्लोटिंग 1500",
    "Grand Celebrations": "भव्य समारोह",
    "Seating 300": "सीटिंग 300",
    "Floating 450": "फ्लोटिंग 450",
    "Intimate Functions": "इंटिमेट फंक्शन्स",
    "Open-Air Format": "ओपन-एयर फॉर्मेट",
    "Seating 500": "सीटिंग 500",
    "Floating 700": "फ्लोटिंग 700",
    "Hilltop Setting": "हिलटॉप सेटिंग",
    "Need help choosing the right venue?": "सही वेन्यू चुनने में मदद चाहिए?",
    "Office hours available on contact page": "ऑफिस समय कॉन्टैक्ट पेज पर उपलब्ध है",
    "Curated Visual Journal": "क्यूरेटेड विजुअल जर्नल",
    "Distinct Venue Styles": "अलग वेन्यू स्टाइल्स",
    "Guest Capacity Events": "गेस्ट कैपेसिटी इवेंट्स",
    "Premium In-House Experience": "प्रीमियम इन-हाउस अनुभव",
    "Celebrations Across Every Setting": "हर सेटिंग में समारोह",
    "Google Reviews": "Google रिव्यू",
    "Google Maps Rating": "Google Maps रेटिंग",
    "View on Google Maps": "Google Maps पर देखें",
    "Read Reviews": "रिव्यू पढ़ें",
    "Business Profile": "बिज़नेस प्रोफाइल",
    "Venue Category": "वेन्यू कैटेगरी",
    "Wedding venue": "वेडिंग वेन्यू",
    "Location": "लोकेशन",
    "Business Hours": "व्यवसाय समय",
    "Signature Moments": "सिग्नेचर मोमेंट्स",
    "Open-Air Venue": "ओपन-एयर वेन्यू",
    "Grand Venue": "भव्य वेन्यू",
    "Decor Ambience": "डेकोर एम्बिएंस",
    "Destination Setting": "डेस्टिनेशन सेटिंग",
    "Ceremony View": "समारोह दृश्य",
    "Event Details": "इवेंट विवरण",
    "Royal event styling with a warm, elevated atmosphere": "गर्म और प्रीमियम माहौल के साथ रॉयल इवेंट स्टाइलिंग",
    "Krushnpingaksh Wada for intimate and traditional celebrations": "आत्मीय और पारंपरिक समारोहों के लिए Krushnpingaksh Wada",
    "Premium Lawns for large-format weddings and receptions": "बड़े पैमाने की शादियों और रिसेप्शन के लिए Premium Lawns",
    "Krushnpingaksh Palace for wedding scale and visual impact": "भव्य शादी पैमाने और विजुअल इम्पैक्ट के लिए Krushnpingaksh Palace",
    "Fixed in-house decoration with premium event presentation": "प्रीमियम इवेंट प्रस्तुति के साथ फिक्स्ड इन-हाउस डेकोरेशन",
    "Krushnpingaksh Hills for limited-guest destination weddings": "सीमित मेहमानों वाली डेस्टिनेशन शादियों के लिए Krushnpingaksh Hills",
    "Elegant setups for weddings, engagements, and receptions": "शादी, सगाई और रिसेप्शन के लिए आकर्षक सेटअप",
    "Refined floral and stage styling across venue formats": "वेन्यू फॉर्मेट्स में परिष्कृत फ्लोरल और स्टेज स्टाइलिंग",
    "Guest Reviews on Google": "Google पर मेहमानों की समीक्षा",
    "Open Google Maps": "Google Maps खोलें",
    "Read More Reviews": "और समीक्षा पढ़ें",
    "Your full name": "आपका पूरा नाम",
    "+91 XXXXX XXXXX": "+91 XXXXX XXXXX",
    "Select": "चुनें",
    "Marriage": "विवाह",
    "Engagement": "सगाई",
    "Birthday Celebration": "जन्मदिन समारोह",
    "Babyshower": "बेबी शॉवर",
    "Stay": "स्टे",
    "Family Outing": "फैमिली आउटिंग",
    "Social Gathering": "सामाजिक समारोह",
    "Up to 150": "150 तक",
    "150 - 300": "150 - 300",
    "300 - 500": "300 - 500",
    "500 - 1000": "500 - 1000",
    "1000 - 1500": "1000 - 1500",
    "Traditional, floral, royal, minimal...": "पारंपरिक, फ्लोरल, रॉयल, मिनिमल...",
    "Share venue preference, expected dates, or anything else we should know.": "वेन्यू पसंद, संभावित तिथि या अन्य जानकारी साझा करें।"
  }
};

function applyStaticTextTranslations(lang) {
  var nodes = document.querySelectorAll('h1,h2,h3,h4,p,span,button,a,li,label,option');
  nodes.forEach(function(el) {
    if (el.children && el.children.length > 0) return;
    var txt = el.textContent && el.textContent.trim();
    if (!txt) return;
    if (!el.dataset.baseText) el.dataset.baseText = txt;
    var baseText = el.dataset.baseText;

    if (lang === 'en') {
      el.textContent = baseText;
      return;
    }

    var dict = staticTextTranslations[lang];
    if (!dict) return;
    el.textContent = dict[baseText] || baseText;
  });

  document.querySelectorAll('[placeholder]').forEach(function(el) {
    var ph = el.getAttribute('placeholder') || '';
    if (!el.dataset.basePlaceholder) el.dataset.basePlaceholder = ph;
    var basePlaceholder = el.dataset.basePlaceholder;

    if (lang === 'en') {
      el.setAttribute('placeholder', basePlaceholder);
      return;
    }

    var dict = staticTextTranslations[lang];
    if (!dict) return;
    el.setAttribute('placeholder', dict[basePlaceholder] || basePlaceholder);
  });
}

(function() {
  function applyLang(lang) {
    var dict = translations[lang];
    if (!dict) return;
    document.querySelectorAll('[data-key]').forEach(function(el) {
      var key = el.getAttribute('data-key');
      if (dict[key]) el.innerHTML = dict[key];
    });
    // Update active state on all lang buttons
    document.querySelectorAll('.lang-btn').forEach(function(btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    applyStaticTextTranslations(lang);
    localStorage.setItem('kp_lang', lang);
  }

  // Bind click events
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      applyLang(this.getAttribute('data-lang'));
    });
  });

  // Apply saved language on load
  var saved = localStorage.getItem('kp_lang');
  if (saved && saved !== 'en') applyLang(saved);
})();


// ========================================
// PETAL EFFECT
// ========================================
function createPetal() {
  var petal = document.createElement("img");
  petal.src = "assets/peach_petal.svg";
  petal.classList.add("petal");
  petal.style.left = Math.random() * window.innerWidth + "px";
  petal.style.animationDuration = 5 + Math.random() * 3 + "s";
  petal.style.opacity = Math.random() * 0.4 + 0.2;
  petal.style.top = "-40px";
  document.body.appendChild(petal);
  setTimeout(function() { petal.remove(); }, 8000);
}
setInterval(createPetal, 1500);


// ========================================
// GSAP SCROLL ANIMATIONS (if GSAP loaded)
// ========================================
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".about-content", {
    scrollTrigger: { trigger: ".about-us", start: "top 80%" },
    y: 50, opacity: 0, duration: 1.2, ease: "power3.out"
  });

  gsap.from(".about-image img", {
    scrollTrigger: { trigger: ".about-image img", start: "top 90%" },
    scale: 0.95, opacity: 0, duration: 1.3, ease: "power2.out"
  });

  gsap.from(".home-service-card", {
    scrollTrigger: { trigger: ".home-services", start: "top 80%" },
    y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power2.out"
  });

  gsap.from(".trust-item", {
    scrollTrigger: { trigger: ".trust-points", start: "top 85%" },
    y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out"
  });

  gsap.from(".policy-card", {
    scrollTrigger: { trigger: ".policies-highlight", start: "top 80%" },
    y: 30, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power2.out"
  });
}


// ========================================
// SLIDESHOW
// ========================================
(function() {
  var slides = document.querySelectorAll(".slide");
  var thumbs = document.querySelectorAll(".thumb");
  if (!slides.length) return;
  var currentIndex = 0;

  function showSlide(index) {
    slides.forEach(function(slide, i) {
      slide.classList.toggle("active", i === index);
    });
    thumbs.forEach(function(thumb, i) {
      thumb.classList.toggle("active", i === index);
    });
    currentIndex = index;
  }

  thumbs.forEach(function(thumb) {
    thumb.addEventListener("click", function() {
      showSlide(parseInt(this.dataset.index));
    });
  });

  setInterval(function() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 5000);
})();


// ========================================
// ENQUIRY FORM
// ========================================
(function() {
  var form = document.getElementById("enquiry-form");
  if (!form) return;

  // ── Filled-state classes (for CSS styling) ──
  var controls = form.querySelectorAll('input, select, textarea');
  controls.forEach(function(control) {
    var group = control.closest('.form-group');
    if (!group) return;
    var toggleFilledState = function() {
      group.classList.toggle('is-filled', !!control.value);
    };
    control.addEventListener('input', toggleFilledState);
    control.addEventListener('change', toggleFilledState);
    toggleFilledState();
  });

  // ── Submit via fetch → contact.php ──
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    var submitBtn = form.querySelector('[type="submit"]');
    var successEl = document.getElementById("form-success");

    // Build payload from every named field
    var payload = {
      name:       form.querySelector('[name="name"]')   ? form.querySelector('[name="name"]').value.trim()   : '',
      phone:      form.querySelector('[name="phone"]')  ? form.querySelector('[name="phone"]').value.trim()  : '',
      email:      form.querySelector('[name="email"]')  ? form.querySelector('[name="email"]').value.trim()  : '',
      event:      form.querySelector('[name="event"]')  ? form.querySelector('[name="event"]').value         : '',
      guests:     form.querySelector('[name="guests"]') ? form.querySelector('[name="guests"]').value        : '',
      theme:      form.querySelector('[name="theme"]')  ? form.querySelector('[name="theme"]').value.trim()  : '',
      message:    form.querySelector('[name="message"]')? form.querySelector('[name="message"]').value.trim(): '',
      event_date: form.querySelector('[name="event_date"]') ? form.querySelector('[name="event_date"]').value : ''
    };

    // Disable button during request
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }

    fetch('contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(function(res) { return res.json(); })
    .then(function(data) {
      if (successEl) {
        successEl.textContent = data.message || 'Thank you. Our team will contact you soon.';
        successEl.classList.remove('form-error');
        if (!data.success) successEl.classList.add('form-error');
        successEl.classList.add('show');
        setTimeout(function() { successEl.classList.remove('show', 'form-error'); }, 5000);
      }
      if (data.success) {
        form.reset();
        controls.forEach(function(ctrl) {
          var group = ctrl.closest('.form-group');
          if (group) group.classList.remove('is-filled');
        });
      }
    })
    .catch(function() {
      if (successEl) {
        successEl.textContent = 'Something went wrong. Please try again or call us directly.';
        successEl.classList.add('show', 'form-error');
        setTimeout(function() { successEl.classList.remove('show', 'form-error'); }, 5000);
      }
    })
    .finally(function() {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Check Availability';
      }
    });
  });
})();


// ========================================
// MAP TABS
// ========================================
function showMap(id, el) {
  var maps = document.querySelectorAll('.map-frame');
  var buttons = document.querySelectorAll('.tab-button');
  maps.forEach(function(map) { map.classList.remove('active'); });
  document.getElementById(id).classList.add('active');
  buttons.forEach(function(btn) { btn.classList.remove('active'); });
  if (el) el.classList.add('active');
}


// ========================================
// HAMBURGER MENU (Mobile)
// ========================================


(function() {
  var btn = document.getElementById('hamburger-btn');
  var menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', function() {
    btn.classList.toggle('active');
    menu.classList.toggle('active');
  });

  menu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      btn.classList.remove('active');
      menu.classList.remove('active');
    });
  });
})();


// ========================================
// WHATSAPP WIDGET
// ========================================
(function() {
  var fab = document.getElementById('wa-fab');
  var card = document.getElementById('wa-card');
  var closeBtn = document.getElementById('wa-card-close');
  if (!fab || !card || !closeBtn) return;

  var isOpen = false;
  fab.addEventListener('click', function() {
    isOpen = !isOpen;
    card.classList.toggle('open', isOpen);
  });
  closeBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    card.classList.remove('open');
    isOpen = false;
  });

  var hasShown = sessionStorage.getItem('wa_card_shown');
  if (!hasShown) {
    setTimeout(function() {
      if (!isOpen) {
        card.classList.add('open'); isOpen = true;
        sessionStorage.setItem('wa_card_shown', '1');
      }
    }, 5000);
  }
})();


// ========================================
// VENUE GALLERY FILTER
// ========================================
function filterVenueGallery(category, el) {
  var gallery = document.getElementById('venue-gallery');
  if (!gallery) return;
  var images = gallery.querySelectorAll('img');
  images.forEach(function(img) {
    if (category === 'all' || img.getAttribute('data-category') === category) {
      img.classList.remove('hidden');
    } else {
      img.classList.add('hidden');
    }
  });
  var tabs = document.querySelectorAll('.vg-tab');
  tabs.forEach(function(tab) { tab.classList.remove('active'); });
  if (el) el.classList.add('active');
}


// ========================================
// FADE-IN ON SCROLL (lightweight)
// ========================================
(function() {
  var items = document.querySelectorAll('.fade-in-up');
  if (!items.length) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(function(item) { observer.observe(item); });
})();

// ========================================
// INSTAGRAM SHOWCASE (lightweight custom render)
// ========================================
(function() {
  var profileRoot = document.getElementById('ig-profile-header');
  var gridRoot = document.getElementById('ig-feed-grid');
  if (!profileRoot || !gridRoot) return;

  var instagramProfile = {
    avatar: "assets/logo21.png",
    handle: "krushnpingaksh_premium_lawns",
    displayName: "Krushnpingaksh Premium Lawns",
    bio: "Luxury wedding venues and celebration staging in Rajgurunagar, Pune.",
    posts: "120+",
    followers: "15k+",
    following: "180+",
    profileUrl: "https://www.instagram.com/krushnpingaksh_premium_lawns/"
  };

  var instagramItems = [
    {
      type: "Reel",
      image: "assets/gallery2.jpg",
      url: "https://www.instagram.com/reel/DUs6hfTjGWd/",
      title: "Royal celebration highlights",
      layout: "hero",
      likes: "",
      comments: "",
      views: ""
    },
    {
      type: "Reel",
      image: "assets/gallery1.jpg",
      url: "https://www.instagram.com/reel/DUVRkHPjX6u/",
      title: "Elegant decor and unforgettable moments",
      layout: "side",
      likes: "",
      comments: "",
      views: ""
    },
    {
      type: "Reel",
      image: "assets/gallery3.jpg",
      url: "https://www.instagram.com/reel/DRmy_4qDNBF/",
      title: "Ceremony details in bloom",
      layout: "wide",
      likes: "",
      comments: "",
      views: ""
    },
    {
      type: "Reel",
      image: "assets/gallery4.jpg",
      url: "https://www.instagram.com/reel/DRe3AWyjDRV/",
      title: "Premium venue walkthrough",
      layout: "wide-right",
      likes: "",
      comments: "",
      views: ""
    }
  ];

  profileRoot.innerHTML = [
    '<div class="ig-profile-shelf">',
    '  <div class="ig-profile-avatar">',
    '    <img src="' + instagramProfile.avatar + '" alt="Instagram profile">',
    '  </div>',
    '  <div class="ig-profile-main">',
    '    <div class="ig-profile-handle-row">',
    '      <span class="ig-profile-handle">@' + instagramProfile.handle + '</span>',
    '      <i class="fas fa-check-circle ig-verified" aria-hidden="true"></i>',
    '    </div>',
    '    <div class="ig-profile-name">' + instagramProfile.displayName + '</div>',
    '    <div class="ig-profile-bio">' + instagramProfile.bio + '</div>',
    '  </div>',
    '  <a class="ig-follow-btn" target="_blank" rel="noopener noreferrer" href="' + instagramProfile.profileUrl + '">',
    '    <i class="fab fa-instagram" aria-hidden="true"></i>Follow on Instagram',
    '  </a>',
    '</div>',
    '<div class="ig-profile-details">',
    '  <span class="ig-stat"><span class="ig-stat-value">' + instagramProfile.posts + '</span><span class="ig-stat-label">Posts</span></span>',
    '  <span class="ig-stat"><span class="ig-stat-value">' + instagramProfile.followers + '</span><span class="ig-stat-label">Followers</span></span>',
    '  <span class="ig-stat"><span class="ig-stat-value">' + instagramProfile.following + '</span><span class="ig-stat-label">Following</span></span>',
    '</div>'
  ].join('');

  gridRoot.innerHTML = instagramItems.map(function(item) {
    var isReel = item.type.toLowerCase() === "reel";
    var tileClasses = "ig-tile" + (item.layout ? " ig-tile--" + item.layout : "");
    var likesHtml = item.likes ? '<span class="ig-meta-chip">' + item.likes + ' likes</span>' : '';
    var commentsHtml = item.comments ? '<span class="ig-meta-chip">' + item.comments + ' comments</span>' : '';
    var viewsHtml = item.views ? '<span class="ig-meta-chip">' + item.views + ' views</span>' : '';
    var metaHiddenClass = (likesHtml || commentsHtml || viewsHtml) ? '' : ' ig-hidden';

    return [
      '<a class="' + tileClasses + '" href="' + item.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + item.title + '">',
      '  <div class="ig-tile-media">',
      '    <img src="' + item.image + '" alt="' + item.title + '" loading="lazy" decoding="async">',
      '    <span class="ig-type-badge"><i class="fab fa-instagram" aria-hidden="true"></i>' + item.type + '</span>',
      (isReel ? '    <span class="ig-tile-play" aria-hidden="true"><i class="fas fa-play"></i></span>' : ''),
      '    <div class="ig-tile-copy">',
      '      <div class="ig-tile-title">' + item.title + '</div>',
      '      <span class="ig-cta-pill">Watch Reel</span>',
      '    </div>',
      '    <div class="ig-meta-strip' + metaHiddenClass + '">',
      likesHtml + commentsHtml + viewsHtml,
      '    </div>',
      '  </div>',
      '</a>'
    ].join('');
  }).join('');
})();
