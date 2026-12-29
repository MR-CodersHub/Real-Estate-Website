/* ==========================================================================
   VALEN ESTATES — FRONT-END STATE & DEMO LOCALSTORAGE LAYER
   Clearly discloses client-side only persistence (NFR-11, TC-12).
   No server authentication, real database, or cross-device sync is implied.
   ========================================================================== */

(function () {
  const KEYS = {
    properties: 'valen_demo_properties_v1',
    enquiries: 'valen_demo_enquiries_v1',
    visits: 'valen_demo_visits_v1'
  };

  function safeParse(raw, fallback) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function seedEnquiriesIfEmpty() {
    if (!localStorage.getItem(KEYS.enquiries)) {
      const seed = [
        {
          id: 'ENQ-DEMO-1',
          type: 'Property Enquiry',
          propertyRef: 'VE-101 · The Cliffside Residence',
          name: 'Rohan Sharma',
          email: 'visitor@example.com',
          phone: '+00 000 000 0001',
          message: 'Requesting architectural dossier and private viewing availability.',
          createdAt: '2026-12-28 10:15',
          status: 'New'
        },
        {
          id: 'ENQ-DEMO-2',
          type: 'Commercial Consultation',
          propertyRef: 'VE-201 · Meridian Glass Atrium',
          name: 'Corporate Lead',
          email: 'corp@example.com',
          phone: '+00 000 000 0002',
          message: 'Interested in full-plate office leasing terms and parking allocation.',
          createdAt: '2026-12-28 11:40',
          status: 'Reviewed'
        }
      ];
      localStorage.setItem(KEYS.enquiries, JSON.stringify(seed));
    }
    if (!localStorage.getItem(KEYS.visits)) {
      const seedVisits = [
        {
          id: 'VIS-DEMO-1',
          propertyRef: 'VE-102 · The Courtyard Home',
          name: 'Karthik Raman',
          email: 'buyer@example.com',
          phone: '+00 000 000 0003',
          preferredDate: '2026-12-30',
          preferredTime: '16:00',
          notes: 'Evening viewing preferred to observe courtyard lighting.',
          createdAt: '2026-12-28 12:05',
          status: 'Scheduled'
        }
      ];
      localStorage.setItem(KEYS.visits, JSON.stringify(seedVisits));
    }
  }

  function getProperties() {
    const raw = localStorage.getItem(KEYS.properties);
    if (!raw) {
      return clone(window.VALEN_DEFAULT_PROPERTIES || []);
    }
    return safeParse(raw, clone(window.VALEN_DEFAULT_PROPERTIES || []));
  }

  function saveProperties(list) {
    localStorage.setItem(KEYS.properties, JSON.stringify(list));
  }

  function addProperty(prop) {
    const list = getProperties();
    const maxOrder = list.reduce((m, item) => Math.max(m, Number(item.addedOrder) || 0), 0);
    const id = prop.id && prop.id.trim() ? prop.id.trim() : `VE-${Math.floor(400 + Math.random() * 599)}`;
    const newRecord = {
      id,
      slug: id.toLowerCase(),
      title: prop.title,
      subtitle: prop.subtitle || 'Sample property added via local Admin Demo',
      category: prop.category || 'Residential',
      type: prop.type || 'Villa',
      status: prop.status || 'Available',
      featured: Boolean(prop.featured),
      isNew: true,
      mosaicSlot: '',
      location: prop.location || 'Sample District',
      city: prop.city || 'Demo City',
      priceValue: Number(prop.priceValue) || 0,
      priceLabel: prop.priceLabel || `$${(Number(prop.priceValue) || 0).toLocaleString()}`,
      priceSuffix: prop.priceSuffix || 'Demo Entry',
      areaSqFt: Number(prop.areaSqFt) || 2500,
      bedrooms: Number(prop.bedrooms) || 0,
      bathrooms: Number(prop.bathrooms) || 0,
      parking: Number(prop.parking) || 2,
      yearBuilt: Number(prop.yearBuilt) || 2026,
      plotSize: prop.plotSize || 'Sample Specification',
      agentId: prop.agentId || 'AG-01',
      images: [prop.image || 'assets/images/prop-maple-pavilion.jpg', 'assets/images/prop-oak-stone-villa.jpg'],
      floorPlanImage: 'assets/images/floorplan-modern.svg',
      description: prop.description || 'Added locally in browser storage via the Admin Dashboard front-end demonstration.',
      overviewHighlights: [
        'Added through front-end Admin Demo (localStorage only)',
        'Replace with approved architectural copy before publishing'
      ],
      amenities: ['Smart Lighting', 'Architectural Glazing', 'Private Parking'],
      specifications: {
        'Record Source': 'Local Browser Demo (localStorage)',
        'Tenure': 'Sample Placeholder'
      },
      floorPlans: [
        { label: 'Indicative Layout', area: `${(Number(prop.areaSqFt) || 2500).toLocaleString()} sq ft`, summary: 'Placeholder floor-plan allocation for demo listing.' }
      ],
      nearby: [
        { place: 'City Centre (Demo)', distance: '12 min drive' }
      ],
      addedOrder: maxOrder + 1
    };
    list.unshift(newRecord);
    saveProperties(list);
    return newRecord;
  }

  function updateProperty(id, patch) {
    const list = getProperties();
    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const updated = Object.assign({}, list[idx], patch);
    if (patch.priceValue !== undefined && !patch.priceLabel) {
      updated.priceLabel = `$${Number(patch.priceValue).toLocaleString()}`;
    }
    if (patch.image) {
      updated.images = [patch.image, ...(list[idx].images || []).slice(1)];
    }
    list[idx] = updated;
    saveProperties(list);
    return updated;
  }

  function deleteProperty(id) {
    const list = getProperties().filter((p) => p.id !== id);
    saveProperties(list);
    return list;
  }

  function getPropertyById(id) {
    const list = getProperties();
    if (!id) return list[0] || null;
    return list.find((p) => p.id.toLowerCase() === String(id).toLowerCase() || p.slug === String(id).toLowerCase()) || list[0] || null;
  }

  function getEnquiries() {
    seedEnquiriesIfEmpty();
    return safeParse(localStorage.getItem(KEYS.enquiries), []);
  }

  function addEnquiry(entry) {
    const list = getEnquiries();
    const record = Object.assign({
      id: `ENQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'New'
    }, entry);
    list.unshift(record);
    localStorage.setItem(KEYS.enquiries, JSON.stringify(list));
    return record;
  }

  function updateEnquiryStatus(id, status) {
    const list = getEnquiries().map((item) => item.id === id ? Object.assign({}, item, { status }) : item);
    localStorage.setItem(KEYS.enquiries, JSON.stringify(list));
    return list;
  }

  function deleteEnquiry(id) {
    const list = getEnquiries().filter((item) => item.id !== id);
    localStorage.setItem(KEYS.enquiries, JSON.stringify(list));
    return list;
  }

  function getVisits() {
    seedEnquiriesIfEmpty();
    return safeParse(localStorage.getItem(KEYS.visits), []);
  }

  function addVisit(entry) {
    const list = getVisits();
    const record = Object.assign({
      id: `VIS-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'Requested'
    }, entry);
    list.unshift(record);
    localStorage.setItem(KEYS.visits, JSON.stringify(list));
    return record;
  }

  function updateVisitStatus(id, status) {
    const list = getVisits().map((item) => item.id === id ? Object.assign({}, item, { status }) : item);
    localStorage.setItem(KEYS.visits, JSON.stringify(list));
    return list;
  }

  function resetAll() {
    localStorage.removeItem(KEYS.properties);
    localStorage.removeItem(KEYS.enquiries);
    localStorage.removeItem(KEYS.visits);
    seedEnquiriesIfEmpty();
  }

  window.ValenStore = {
    getProperties,
    saveProperties,
    addProperty,
    updateProperty,
    deleteProperty,
    getPropertyById,
    getEnquiries,
    addEnquiry,
    updateEnquiryStatus,
    deleteEnquiry,
    getVisits,
    addVisit,
    updateVisitStatus,
    resetAll
  };
})();
