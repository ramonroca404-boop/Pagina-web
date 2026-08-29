/**
 * PIRATAS PAILÓN (BOLIVIA) - JAVASCRIPT APPLICATION CORE
 * Features: Leaflet.js Realtime Map, Dynamic Route & Pricing in Bolivianos,
 * Fleet Simulation, Captain Dashboard Mode, In-App Chat, Promocodes & Web Audio.
 */

// =============================================================================
// 1. GLOBAL CONSTANTS & PAILÓN MUNICIPALITY DATA
// =============================================================================

const PAILON_COORDS = {
  lat: -17.6586,
  lng: -62.7185,
  zoom: 15
};

// Landmarks in Pailón, Santa Cruz, Bolivia
const PAILON_LANDMARKS = [
  { id: 'plaza', name: 'Plaza Principal 13 de Mayo', desc: 'Centro de Pailón', lat: -17.6586, lng: -62.7185, icon: 'fa-tree' },
  { id: 'mercado', name: 'Mercado Municipal Pailón', desc: 'Feria Campesina y Comercio', lat: -17.6565, lng: -62.7212, icon: 'fa-store' },
  { id: 'terminal', name: 'Terminal de Buses Bioceánica', desc: 'Salidas a Sta. Cruz y Pto. Suárez', lat: -17.6538, lng: -62.7245, icon: 'fa-bus' },
  { id: 'hospital', name: 'Hospital Virgen de Fátima', desc: 'Centro de Salud Municipal', lat: -17.6620, lng: -62.7160, icon: 'fa-hospital' },
  { id: 'puente', name: 'Puente Pailón (Río Grande)', desc: 'Carretera Internacional', lat: -17.6480, lng: -62.7380, icon: 'fa-bridge' },
  { id: 'silos', name: 'Silos y Parque Agroindustrial', desc: 'Zona de Acopio de Granos', lat: -17.6670, lng: -62.7100, icon: 'fa-wheat-awn' },
  { id: 'estacion', name: 'Estación Ferroviaria Pailón', desc: 'Ferroviaria Oriental', lat: -17.6550, lng: -62.7165, icon: 'fa-train-subway' },
  { id: 'balneario', name: 'Balneario Costanera Río Grande', desc: 'Área recreativa y cabañas', lat: -17.6450, lng: -62.7420, icon: 'fa-water' }
];

// Fleet Categories for PIRATAS Pailón
const VEHICLE_CATEGORIES = [
  {
    id: 'moto',
    name: 'Pirata Moto / Torito',
    badge: 'Popular',
    desc: 'Rápido y económico para calles de Pailón',
    iconClass: 'fa-motorcycle',
    imageSrc: 'assets/logo_moto.jpg',
    basePrice: 4.0,
    pricePerKm: 1.5,
    capacity: '1-2 pers',
    etaMin: 2
  },
  {
    id: 'eco',
    name: 'Pirata Auto Confort',
    badge: 'Recomendado',
    desc: 'Taxi con aire acondicionado y confort total',
    iconClass: 'fa-taxi',
    basePrice: 7.0,
    pricePerKm: 2.2,
    capacity: '4 pers',
    etaMin: 4
  },
  {
    id: 'comfort',
    name: 'Pirata Capitán VIP',
    badge: 'VIP',
    desc: 'Vagonetas y SUVs modernas con capitanes top',
    iconClass: 'fa-car-side',
    basePrice: 12.0,
    pricePerKm: 3.5,
    capacity: '4-6 pers',
    etaMin: 5
  },
  {
    id: 'delivery',
    name: 'Pirata Encomiendas',
    badge: 'Express',
    desc: 'Envíos seguros de paquetes, repuestos y compras',
    iconClass: 'fa-box-open',
    basePrice: 6.0,
    pricePerKm: 1.8,
    capacity: 'Hasta 25 kg',
    etaMin: 3
  },
  {
    id: 'cargo',
    name: 'Pirata Agro Carga',
    badge: 'Campo',
    desc: 'Camioneta para herramientas, granos y campo',
    iconClass: 'fa-truck-pickup',
    basePrice: 25.0,
    pricePerKm: 5.0,
    capacity: 'Hasta 800 kg',
    etaMin: 7
  }
];

// Local Certified Captains in Pailón
const LOCAL_DRIVERS = [
  {
    name: 'Cap. Rolando Vaca Pinto',
    phone: '+591 71392841',
    rating: 4.95,
    trips: 720,
    car: 'Toyota Caldina Blanco',
    plate: '3948-LNP',
    photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    type: 'eco'
  },
  {
    name: 'Cap. Carlos Justiniano',
    phone: '+591 76045192',
    rating: 4.97,
    trips: 640,
    car: 'Torito Pirata Veloz',
    plate: '4821-XRT',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    type: 'moto'
  },
  {
    name: 'Cap. Silvia Cuéllar Mercado',
    phone: '+591 77619283',
    rating: 4.99,
    trips: 490,
    car: 'Suzuki Vitara Gris',
    plate: '5190-BDS',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    type: 'comfort'
  },
  {
    name: 'Cap. Juan de Dios Ribera',
    phone: '+591 78521094',
    rating: 4.91,
    trips: 830,
    car: 'Hilux 4x4 Negra',
    plate: '2844-KLA',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    type: 'cargo'
  }
];

// =============================================================================
// 2. APPLICATION STATE
// =============================================================================

const AppState = {
  currentMode: 'passenger', // 'passenger' | 'driver'
  selectedVehicleId: 'moto',
  pickupLocation: {
    name: 'Plaza Principal 13 de Mayo, Pailón',
    lat: PAILON_LANDMARKS[0].lat,
    lng: PAILON_LANDMARKS[0].lng
  },
  destinationLocation: null,
  routeDistanceKm: 0,
  routeDurationMin: 0,
  calculatedPrice: 0,
  appliedPromo: null,
  paymentMethod: { id: 'cash', name: 'Efectivo en Bs' },
  
  // Trip Simulation
  rideStatus: 'IDLE', // 'IDLE' | 'SEARCHING' | 'DRIVER_EN_ROUTE' | 'DRIVER_ARRIVED' | 'IN_TRIP' | 'COMPLETED'
  activeDriver: null,
  driverMarker: null,
  simulationInterval: null,
  
  // Driver Mode State
  driverEarnings: 180.00,
  driverTripsCount: 18,
  driverIsOnline: true,
  incomingRequestTimer: null,
  
  // Chat
  chatMessages: [],
  unreadChatCount: 0,
  
  // Storage
  tripsHistory: []
};

// =============================================================================
// 3. SOUND SYNTHESIZER (WEB AUDIO API)
// =============================================================================

class SoundFX {
  static playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880.00, ctx.currentTime + 0.12);
      
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch(e) {}
  }

  static playNotification() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch(e) {}
  }

  static playAlert() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.setValueAtTime(600, ctx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch(e) {}
  }
}

// =============================================================================
// 4. MAP INITIALIZATION & TRAFFIC SIMULATION (LEAFLET.JS)
// =============================================================================

let map;
let pickupMarker = null;
let destinationMarker = null;
let routeLine = null;
let trafficDriverMarkers = [];

function initMap() {
  map = L.map('map', {
    center: [PAILON_COORDS.lat, PAILON_COORDS.lng],
    zoom: PAILON_COORDS.zoom,
    zoomControl: false,
    attributionControl: false
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
  }).addTo(map);

  L.control.zoom({ position: 'bottomright' }).addTo(map);

  setPickupMarker(AppState.pickupLocation.lat, AppState.pickupLocation.lng, AppState.pickupLocation.name);

  map.on('click', (e) => {
    if (AppState.rideStatus !== 'IDLE') return;

    if (!AppState.destinationLocation) {
      setDestinationMarker(e.latlng.lat, e.latlng.lng, `Punto en Pailón (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`);
    } else {
      setDestinationMarker(e.latlng.lat, e.latlng.lng, `Destino seleccionado (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`);
    }
  });

  spawnAmbientTraffic();
}

function createCustomPin(title, isPickup = true) {
  const className = isPickup ? 'pin-bubble pickup' : 'pin-bubble';
  const iconWrapClass = isPickup ? 'pin-icon-wrapper pickup' : 'pin-icon-wrapper';
  const icon = isPickup ? '<i class="fa-solid fa-anchor"></i>' : '<i class="fa-solid fa-location-dot"></i>';

  return L.divIcon({
    className: 'custom-map-pin',
    html: `
      <div class="${className}">${title}</div>
      <div class="${iconWrapClass}">${icon}</div>
    `,
    iconSize: [130, 64],
    iconAnchor: [65, 54]
  });
}

function setPickupMarker(lat, lng, name) {
  AppState.pickupLocation = { name, lat, lng };
  document.getElementById('inputOrigin').value = name;

  if (pickupMarker) {
    pickupMarker.setLatLng([lat, lng]);
  } else {
    pickupMarker = L.marker([lat, lng], {
      icon: createCustomPin('Punto de Partida', true),
      zIndexOffset: 1000
    }).addTo(map);
  }

  if (AppState.destinationLocation) {
    calculateAndDrawRoute();
  }
}

function setDestinationMarker(lat, lng, name) {
  AppState.destinationLocation = { name, lat, lng };
  document.getElementById('inputDestination').value = name;

  if (destinationMarker) {
    destinationMarker.setLatLng([lat, lng]);
  } else {
    destinationMarker = L.marker([lat, lng], {
      icon: createCustomPin(name.split(',')[0], false),
      zIndexOffset: 1000
    }).addTo(map);
  }

  calculateAndDrawRoute();
}

function spawnAmbientTraffic() {
  trafficDriverMarkers.forEach(m => map.removeLayer(m));
  trafficDriverMarkers = [];

  for (let i = 0; i < 9; i++) {
    const isMoto = i % 2 === 0;
    const offsetLat = (Math.random() - 0.5) * 0.016;
    const offsetLng = (Math.random() - 0.5) * 0.020;
    const lat = PAILON_COORDS.lat + offsetLat;
    const lng = PAILON_COORDS.lng + offsetLng;

    const iconHtml = isMoto 
      ? `<div class="driver-marker-moto"><img src="assets/logo_moto.jpg" class="driver-moto-img" alt="Moto Piratas"></div>`
      : `<div class="driver-marker-car"><i class="fa-solid fa-car-side"></i></div>`;

    const customIcon = L.divIcon({
      className: 'driver-ambient-icon',
      html: iconHtml,
      iconSize: [38, 38],
      iconAnchor: [19, 19]
    });

    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
    trafficDriverMarkers.push(marker);

    setInterval(() => {
      if (AppState.rideStatus === 'IN_TRIP') return;
      const cur = marker.getLatLng();
      const newLat = cur.lat + (Math.random() - 0.5) * 0.0008;
      const newLng = cur.lng + (Math.random() - 0.5) * 0.0008;
      marker.setLatLng([newLat, newLng]);
    }, 4000 + Math.random() * 2000);
  }
}

function calculateAndDrawRoute() {
  if (!AppState.pickupLocation || !AppState.destinationLocation) return;

  const start = [AppState.pickupLocation.lat, AppState.pickupLocation.lng];
  const end = [AppState.destinationLocation.lat, AppState.destinationLocation.lng];

  const dLat = (end[0] - start[0]) * 111.32;
  const dLng = (end[1] - start[1]) * 40075 * Math.cos(start[0] * Math.PI / 180) / 360;
  const straightDist = Math.sqrt(dLat * dLat + dLng * dLng);
  const roadDistance = Math.max(0.6, straightDist * 1.35);
  
  AppState.routeDistanceKm = parseFloat(roadDistance.toFixed(1));
  AppState.routeDurationMin = Math.max(2, Math.round(roadDistance * 2.3));

  const midLat = start[0] + (end[0] - start[0]) * 0.5 + 0.0007;
  const midLng = start[1] + (end[1] - start[1]) * 0.5 - 0.0005;
  const routePoints = [start, [midLat, midLng], end];

  if (routeLine) {
    map.removeLayer(routeLine);
  }

  routeLine = L.polyline(routePoints, {
    color: '#FFAA00',
    weight: 6,
    opacity: 0.95,
    dashArray: '8, 8',
    lineJoin: 'round'
  }).addTo(map);

  map.fitBounds(routeLine.getBounds(), { padding: [65, 65] });

  renderVehicleCards();
  updateTripStatsUI();
  enableOrderButton();
}

// =============================================================================
// 5. FLEET CARDS, PRICING & PROMOCODES
// =============================================================================

function renderVehicleCards() {
  const container = document.getElementById('vehicleCardsGrid');
  container.innerHTML = '';

  VEHICLE_CATEGORIES.forEach(v => {
    const dist = AppState.routeDistanceKm || 1.8;
    let baseCalculated = v.basePrice + (dist * v.pricePerKm);
    
    let finalFare = baseCalculated;
    let oldFareHtml = '';
    if (AppState.appliedPromo) {
      const discount = (baseCalculated * AppState.appliedPromo.percent) / 100;
      finalFare = baseCalculated - discount;
      oldFareHtml = `<span class="vehicle-discount-old">Bs ${baseCalculated.toFixed(2)}</span>`;
    }

    const isSelected = v.id === AppState.selectedVehicleId;

    const imgOrIcon = v.imageSrc
      ? `<img src="${v.imageSrc}" class="vehicle-custom-img" alt="${v.name}">`
      : `<i class="fa-solid ${v.iconClass}"></i>`;

    const card = document.createElement('div');
    card.className = `vehicle-card ${isSelected ? 'active' : ''}`;
    card.dataset.vehicleId = v.id;
    card.innerHTML = `
      <div class="vehicle-left">
        <div class="vehicle-img-box">
          ${imgOrIcon}
        </div>
        <div class="vehicle-info">
          <h4>${v.name} <span class="badge-pop">${v.badge}</span></h4>
          <p class="vehicle-desc">${v.desc}</p>
          <div class="vehicle-meta">
            <span><i class="fa-solid fa-users"></i> ${v.capacity}</span>
            <span>•</span>
            <span><i class="fa-solid fa-bolt text-gold"></i> ${v.etaMin} min llegada</span>
          </div>
        </div>
      </div>
      <div class="vehicle-right">
        ${oldFareHtml}
        <div class="vehicle-price"><span class="currency">Bs</span>${finalFare.toFixed(2)}</div>
        <div class="vehicle-eta">Tarifa Fija</div>
      </div>
    `;

    card.addEventListener('click', () => {
      document.querySelectorAll('.vehicle-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      AppState.selectedVehicleId = v.id;
      updateTripStatsUI();
      enableOrderButton();
      SoundFX.playNotification();
    });

    container.appendChild(card);
  });
}

function updateTripStatsUI() {
  const currentVehicle = VEHICLE_CATEGORIES.find(v => v.id === AppState.selectedVehicleId) || VEHICLE_CATEGORIES[0];
  const dist = AppState.routeDistanceKm || 1.8;
  let rawPrice = currentVehicle.basePrice + (dist * currentVehicle.pricePerKm);

  if (AppState.appliedPromo) {
    const discount = (rawPrice * AppState.appliedPromo.percent) / 100;
    rawPrice -= discount;
  }

  AppState.calculatedPrice = parseFloat(rawPrice.toFixed(2));

  const statsContainer = document.getElementById('tripQuickStats');
  const distEl = document.getElementById('tripDistance');
  const durEl = document.getElementById('tripDuration');
  const priceEl = document.getElementById('tripFinalPrice');

  if (AppState.destinationLocation) {
    statsContainer.classList.remove('hidden');
    distEl.textContent = `${AppState.routeDistanceKm} km`;
    durEl.textContent = `~${AppState.routeDurationMin} min`;
    priceEl.textContent = AppState.calculatedPrice.toFixed(2);
  } else {
    statsContainer.classList.add('hidden');
  }
}

function enableOrderButton() {
  const btn = document.getElementById('btnOrderRide');
  const text = document.getElementById('orderButtonText');

  if (AppState.destinationLocation) {
    btn.removeAttribute('disabled');
    const selectedVeh = VEHICLE_CATEGORIES.find(v => v.id === AppState.selectedVehicleId);
    text.textContent = `Zarpar con ${selectedVeh.name} • Bs ${AppState.calculatedPrice.toFixed(2)}`;
  } else {
    btn.setAttribute('disabled', 'true');
    text.textContent = 'Elige tu Destino para Zarpar';
  }
}

function renderQuickPlaces() {
  const container = document.getElementById('quickPlacesList');
  container.innerHTML = '';

  PAILON_LANDMARKS.forEach(place => {
    const chip = document.createElement('button');
    chip.className = 'quick-chip-item';
    chip.innerHTML = `<i class="fa-solid ${place.icon}"></i> ${place.name.split('(')[0]}`;
    
    chip.addEventListener('click', () => {
      setDestinationMarker(place.lat, place.lng, place.name);
      SoundFX.playNotification();
      showToast(`Ruta fijada: ${place.name}`, 'info');
    });

    container.appendChild(chip);
  });
}

// =============================================================================
// 6. RIDE LIFECYCLE SIMULATION
// =============================================================================

function startRideRequest() {
  if (!AppState.destinationLocation) {
    showToast('Selecciona un destino en Pailón', 'warning');
    return;
  }

  AppState.rideStatus = 'SEARCHING';
  SoundFX.playNotification();

  const modalSearching = document.getElementById('modalSearching');
  const veh = VEHICLE_CATEGORIES.find(v => v.id === AppState.selectedVehicleId);
  document.getElementById('searchingVehicleName').textContent = veh.name;
  document.getElementById('searchingVehiclePrice').textContent = `Bs ${AppState.calculatedPrice.toFixed(2)}`;
  
  const searchIconContainer = document.getElementById('searchingVehicleIcon');
  if (searchIconContainer) {
    if (veh.imageSrc) {
      searchIconContainer.outerHTML = `<img src="${veh.imageSrc}" class="searching-moto-img" id="searchingVehicleIcon" alt="${veh.name}">`;
    } else {
      searchIconContainer.outerHTML = `<i class="fa-solid ${veh.iconClass} searching-icon" id="searchingVehicleIcon"></i>`;
    }
  }
  
  modalSearching.classList.remove('hidden');

  setTimeout(() => {
    if (AppState.rideStatus !== 'SEARCHING') return;
    modalSearching.classList.add('hidden');
    assignDriverToRide();
  }, 2600);
}

function assignDriverToRide() {
  AppState.rideStatus = 'DRIVER_EN_ROUTE';
  SoundFX.playChime();

  const matchedDriver = LOCAL_DRIVERS.find(d => d.type === AppState.selectedVehicleId) || LOCAL_DRIVERS[0];
  AppState.activeDriver = matchedDriver;

  AppState.chatMessages = [
    { sender: 'driver', text: `¡Saludos! Soy el ${matchedDriver.name}. Zarpando hacia tu punto en ${AppState.pickupLocation.name.split(',')[0]}.`, time: getFormattedTime() }
  ];
  AppState.unreadChatCount = 1;
  updateChatUI();

  document.getElementById('activeDriverName').textContent = matchedDriver.name;
  document.getElementById('activeDriverCar').innerHTML = `${matchedDriver.car} • <b class="plate-number">${matchedDriver.plate}</b>`;
  document.getElementById('activeDriverRating').textContent = matchedDriver.rating;
  document.getElementById('activeDriverPhoto').src = matchedDriver.photo;
  document.getElementById('activeRidePrice').textContent = `Bs ${AppState.calculatedPrice.toFixed(2)}`;
  document.getElementById('activeRidePaymentMethod').textContent = `(${AppState.paymentMethod.name.split(' ')[0]})`;
  document.getElementById('activeRideOriginText').textContent = AppState.pickupLocation.name.split(',')[0];
  document.getElementById('activeRideDestText').textContent = AppState.destinationLocation.name.split(',')[0];

  document.getElementById('activeRideCard').classList.remove('hidden');
  document.getElementById('passengerPanel').classList.add('hidden');

  showToast(`¡Capitán Asignado! ${matchedDriver.name} en camino.`, 'success');

  const startLat = AppState.pickupLocation.lat + 0.0045;
  const startLng = AppState.pickupLocation.lng + 0.0045;
  
  const iconHtml = AppState.selectedVehicleId === 'moto'
    ? `<div class="driver-marker-moto" style="border-color: #FFAA00;"><img src="assets/logo_moto.jpg" class="driver-moto-img" alt="Moto Pirata"></div>`
    : `<div class="driver-marker-car" style="border-color: #FFAA00; color:#FFAA00"><i class="fa-solid fa-car-side"></i></div>`;

  if (AppState.driverMarker) map.removeLayer(AppState.driverMarker);

  AppState.driverMarker = L.marker([startLat, startLng], {
    icon: L.divIcon({ className: 'driver-live-icon', html: iconHtml, iconSize: [38, 38], iconAnchor: [19, 19] })
  }).addTo(map);

  animateMarkerMovement(
    AppState.driverMarker,
    [startLat, startLng],
    [AppState.pickupLocation.lat, AppState.pickupLocation.lng],
    3800,
    () => {
      AppState.rideStatus = 'DRIVER_ARRIVED';
      SoundFX.playAlert();
      document.getElementById('activeRideStatusText').textContent = '¡Tu Capitán Pirata ha llegado!';
      document.getElementById('activeRideETA').textContent = 'A bordo';
      showToast(`¡${matchedDriver.name} está esperándote afuera!`, 'info');

      setTimeout(() => {
        if (AppState.rideStatus !== 'DRIVER_ARRIVED') return;
        AppState.rideStatus = 'IN_TRIP';
        document.getElementById('activeRideStatusText').textContent = 'Navegando hacia el destino en Pailón';
        document.getElementById('activeRideETA').textContent = `${AppState.routeDurationMin} min`;
        SoundFX.playNotification();

        animateMarkerMovement(
          AppState.driverMarker,
          [AppState.pickupLocation.lat, AppState.pickupLocation.lng],
          [AppState.destinationLocation.lat, AppState.destinationLocation.lng],
          7500,
          () => {
            finishRideAndShowRating();
          }
        );
      }, 3000);
    }
  );
}

function animateMarkerMovement(marker, from, to, durationMs, onComplete) {
  const frames = 50;
  const intervalTime = durationMs / frames;
  let currentFrame = 0;

  if (AppState.simulationInterval) clearInterval(AppState.simulationInterval);

  AppState.simulationInterval = setInterval(() => {
    currentFrame++;
    const progress = currentFrame / frames;
    const curLat = from[0] + (to[0] - from[0]) * progress;
    const curLng = from[1] + (to[1] - from[1]) * progress;

    marker.setLatLng([curLat, curLng]);

    const remainingTime = Math.max(1, Math.round((1 - progress) * 3));
    if (AppState.rideStatus === 'DRIVER_EN_ROUTE') {
      document.getElementById('activeRideETA').textContent = `${remainingTime} min`;
    }

    if (currentFrame >= frames) {
      clearInterval(AppState.simulationInterval);
      if (onComplete) onComplete();
    }
  }, intervalTime);
}

function finishRideAndShowRating() {
  AppState.rideStatus = 'COMPLETED';
  SoundFX.playChime();

  document.getElementById('activeRideCard').classList.add('hidden');

  const tripRecord = {
    date: new Date().toLocaleDateString('es-BO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    vehicle: VEHICLE_CATEGORIES.find(v => v.id === AppState.selectedVehicleId).name,
    origin: AppState.pickupLocation.name.split(',')[0],
    destination: AppState.destinationLocation.name.split(',')[0],
    price: AppState.calculatedPrice.toFixed(2),
    driver: AppState.activeDriver.name
  };
  AppState.tripsHistory.unshift(tripRecord);
  saveHistoryToStorage();

  document.getElementById('ratingFinalPrice').textContent = `Bs ${AppState.calculatedPrice.toFixed(2)}`;
  document.getElementById('ratingPaymentMethod').textContent = AppState.paymentMethod.name;
  document.getElementById('ratingRouteSummary').textContent = `${tripRecord.origin} ➔ ${tripRecord.destination}`;
  document.getElementById('ratingDriverName').textContent = AppState.activeDriver.name;

  document.getElementById('modalRating').classList.remove('hidden');
}

function resetBookingToIdle() {
  AppState.rideStatus = 'IDLE';
  if (AppState.simulationInterval) clearInterval(AppState.simulationInterval);
  if (AppState.driverMarker) map.removeLayer(AppState.driverMarker);
  if (destinationMarker) {
    map.removeLayer(destinationMarker);
    destinationMarker = null;
  }
  if (routeLine) {
    map.removeLayer(routeLine);
    routeLine = null;
  }

  AppState.destinationLocation = null;
  document.getElementById('inputDestination').value = '';
  document.getElementById('passengerPanel').classList.remove('hidden');
  document.getElementById('activeRideCard').classList.add('hidden');
  document.getElementById('modalSearching').classList.add('hidden');
  document.getElementById('modalRating').classList.add('hidden');

  map.setView([PAILON_COORDS.lat, PAILON_COORDS.lng], PAILON_COORDS.zoom);
  enableOrderButton();
  updateTripStatsUI();
}

// =============================================================================
// 7. DRIVER / CAPTAIN DASHBOARD MODE
// =============================================================================

function toggleAppMode(mode) {
  AppState.currentMode = mode;

  const btnPass = document.getElementById('btnModePassenger');
  const btnDriv = document.getElementById('btnModeDriver');
  const passPanel = document.getElementById('passengerPanel');
  const drivPanel = document.getElementById('driverPanel');

  if (mode === 'passenger') {
    btnPass.classList.add('active');
    btnDriv.classList.remove('active');
    passPanel.classList.remove('hidden');
    drivPanel.classList.add('hidden');
    showToast('Modo Pasajero activado', 'info');
  } else {
    btnDriv.classList.add('active');
    btnPass.classList.remove('active');
    passPanel.classList.add('hidden');
    drivPanel.classList.remove('hidden');
    showToast('Modo Capitán Chofer activado 🏴‍☠️', 'success');
  }
}

function simulateIncomingDriverRequest() {
  if (!AppState.driverIsOnline) {
    showToast('Debes estar CONECTADO para recibir carreras', 'warning');
    return;
  }

  SoundFX.playAlert();

  const pickup = PAILON_LANDMARKS[Math.floor(Math.random() * 4)];
  let dropoff = PAILON_LANDMARKS[4 + Math.floor(Math.random() * 4)];

  const randomFare = (9 + Math.random() * 15).toFixed(2);
  const randomDist = (1.6 + Math.random() * 3.2).toFixed(1);

  document.getElementById('incomingFare').textContent = randomFare;
  document.getElementById('incomingDist').textContent = `${randomDist} km • ~${Math.round(randomDist * 2.3)} min`;
  document.getElementById('incomingPickup').textContent = pickup.name;
  document.getElementById('incomingDropoff').textContent = dropoff.name;

  const modal = document.getElementById('modalDriverRequest');
  modal.classList.remove('hidden');

  if (AppState.incomingRequestTimer) clearTimeout(AppState.incomingRequestTimer);
  AppState.incomingRequestTimer = setTimeout(() => {
    modal.classList.add('hidden');
    showToast('Solicitud expirada', 'warning');
  }, 15000);

  document.getElementById('btnAcceptDriverRide').onclick = () => {
    clearTimeout(AppState.incomingRequestTimer);
    modal.classList.add('hidden');
    SoundFX.playChime();
    
    AppState.driverEarnings += parseFloat(randomFare);
    AppState.driverTripsCount += 1;
    document.getElementById('driverEarnings').textContent = AppState.driverEarnings.toFixed(2);
    document.getElementById('driverTripsCount').textContent = AppState.driverTripsCount;

    showToast(`¡Travesía Aceptada! +Bs ${randomFare}`, 'success');

    setPickupMarker(pickup.lat, pickup.lng, pickup.name);
    setDestinationMarker(dropoff.lat, dropoff.lng, dropoff.name);
  };

  document.getElementById('btnRejectDriverRide').onclick = () => {
    clearTimeout(AppState.incomingRequestTimer);
    modal.classList.add('hidden');
    showToast('Solicitud rechazada', 'info');
  };
}

// =============================================================================
// 8. CHAT SYSTEM
// =============================================================================

function updateChatUI() {
  const container = document.getElementById('chatMessagesList');
  container.innerHTML = '';

  AppState.chatMessages.forEach(msg => {
    const div = document.createElement('div');
    div.className = `chat-msg ${msg.sender}`;
    div.innerHTML = `
      ${msg.text}
      <span class="chat-time">${msg.time}</span>
    `;
    container.appendChild(div);
  });

  container.scrollTop = container.scrollHeight;

  const dot = document.getElementById('chatUnreadDot');
  if (AppState.unreadChatCount > 0) {
    dot.textContent = AppState.unreadChatCount;
    dot.classList.remove('hidden');
  } else {
    dot.classList.add('hidden');
  }
}

function sendChatMessage(text) {
  if (!text.trim()) return;

  AppState.chatMessages.push({
    sender: 'passenger',
    text: text.trim(),
    time: getFormattedTime()
  });

  updateChatUI();
  SoundFX.playNotification();

  setTimeout(() => {
    const replies = [
      '¡Entendido mi capitán! Ya voy doblando la esquina.',
      'Excelente amigo, en 1 minuto llego a tu punto.',
      'Auto blanco con intermitentes encendidos.',
      'Sin problema, cuento con cambio para ti.'
    ];
    const autoReply = replies[Math.floor(Math.random() * replies.length)];

    AppState.chatMessages.push({
      sender: 'driver',
      text: autoReply,
      time: getFormattedTime()
    });

    AppState.unreadChatCount++;
    updateChatUI();
    SoundFX.playNotification();
  }, 1500);
}

// =============================================================================
// 9. PROMOS, PAYMENTS & STORAGE
// =============================================================================

function applyPromoCode(code) {
  const upper = code.trim().toUpperCase();
  if (upper === 'PIRATA2026') {
    AppState.appliedPromo = { code: 'PIRATA2026', percent: 20 };
    document.getElementById('discountPercent').textContent = '20%';
    document.getElementById('appliedPromoCode').textContent = 'PIRATA2026';
    document.getElementById('discountBanner').classList.remove('hidden');
    document.getElementById('promoButtonText').textContent = '20% OFF';
    showToast('¡Cupón PIRATA2026 activado! (20% OFF)', 'success');
  } else if (upper === 'BARCOPAILON') {
    AppState.appliedPromo = { code: 'BARCOPAILON', percent: 15 };
    document.getElementById('discountPercent').textContent = '15%';
    document.getElementById('appliedPromoCode').textContent = 'BARCOPAILON';
    document.getElementById('discountBanner').classList.remove('hidden');
    document.getElementById('promoButtonText').textContent = '15% OFF';
    showToast('¡Cupón BARCOPAILON activado! (15% OFF)', 'success');
  } else {
    showToast('Código promocional no válido', 'warning');
    return;
  }

  document.getElementById('modalPromo').classList.add('hidden');
  renderVehicleCards();
  updateTripStatsUI();
  enableOrderButton();
}

function removePromoCode() {
  AppState.appliedPromo = null;
  document.getElementById('discountBanner').classList.add('hidden');
  document.getElementById('promoButtonText').textContent = 'Cupón';
  renderVehicleCards();
  updateTripStatsUI();
  enableOrderButton();
  showToast('Descuento retirado', 'info');
}

function saveHistoryToStorage() {
  try {
    localStorage.setItem('piratas_pailon_history', JSON.stringify(AppState.tripsHistory));
  } catch(e) {}
}

function loadHistoryFromStorage() {
  try {
    const data = localStorage.getItem('piratas_pailon_history');
    if (data) {
      AppState.tripsHistory = JSON.parse(data);
    } else {
      AppState.tripsHistory = [
        { date: 'Hoy, 19:15', vehicle: 'Pirata Moto / Torito', origin: 'Plaza 13 de Mayo', destination: 'Mercado Municipal', price: '4.50', driver: 'Cap. Carlos Justiniano' },
        { date: '26 Ago, 14:30', vehicle: 'Pirata Auto Confort', origin: 'Terminal Bioceánica', destination: 'Hospital Virgen de Fátima', price: '7.50', driver: 'Cap. Rolando Vaca' }
      ];
    }
  } catch(e) {}
}

function renderTripHistory() {
  const container = document.getElementById('historyListContainer');
  container.innerHTML = '';

  if (AppState.tripsHistory.length === 0) {
    container.innerHTML = '<p class="text-muted" style="text-align:center; padding: 20px;">No hay travesías registradas aún.</p>';
    return;
  }

  AppState.tripsHistory.forEach(trip => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <div class="history-item-header">
        <span class="history-vehicle"><i class="fa-solid fa-anchor text-gold"></i> ${trip.vehicle}</span>
        <span class="history-price">Bs ${trip.price}</span>
      </div>
      <div class="history-route">
        <span>${trip.origin} ➔ ${trip.destination}</span>
      </div>
      <div class="history-date">
        <span><i class="fa-solid fa-user-shield"></i> ${trip.driver} • ${trip.date}</span>
      </div>
    `;
    container.appendChild(item);
  });
}

// =============================================================================
// 10. NOTIFICATIONS & DOM BINDINGS
// =============================================================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-info text-cyan"></i>';
  if (type === 'success') icon = '<i class="fa-solid fa-circle-check text-neon"></i>';
  if (type === 'warning') icon = '<i class="fa-solid fa-triangle-exclamation text-gold"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    toast.style.transition = 'all 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function getFormattedTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function setupEventListeners() {
  document.getElementById('btnModePassenger').addEventListener('click', () => toggleAppMode('passenger'));
  document.getElementById('btnModeDriver').addEventListener('click', () => toggleAppMode('driver'));

  document.getElementById('btnOrderRide').addEventListener('click', startRideRequest);
  document.getElementById('btnCancelSearch').addEventListener('click', () => {
    AppState.rideStatus = 'IDLE';
    document.getElementById('modalSearching').classList.add('hidden');
    showToast('Búsqueda cancelada', 'info');
  });

  document.getElementById('btnCancelActiveRide').addEventListener('click', () => {
    if (confirm('¿Estás seguro de cancelar esta carrera en Pailón?')) {
      resetBookingToIdle();
      showToast('Carrera cancelada', 'warning');
    }
  });

  document.getElementById('btnLocateMe').addEventListener('click', () => {
    map.setView([PAILON_COORDS.lat, PAILON_COORDS.lng], 16);
    SoundFX.playNotification();
    showToast('Ubicado en Plaza Principal 13 de Mayo, Pailón', 'info');
  });

  document.getElementById('btnResetView').addEventListener('click', () => {
    map.setView([PAILON_COORDS.lat, PAILON_COORDS.lng], PAILON_COORDS.zoom);
  });

  document.getElementById('btnToggleTraffic').addEventListener('click', () => {
    spawnAmbientTraffic();
    showToast('Flota Piratas de Pailón actualizada', 'info');
  });

  document.getElementById('btnClearOrigin').addEventListener('click', () => {
    document.getElementById('inputOrigin').value = '';
  });
  document.getElementById('btnClearDest').addEventListener('click', () => {
    document.getElementById('inputDestination').value = '';
    if (destinationMarker) map.removeLayer(destinationMarker);
    if (routeLine) map.removeLayer(routeLine);
    AppState.destinationLocation = null;
    enableOrderButton();
    updateTripStatsUI();
  });

  document.getElementById('btnSwapLocations').addEventListener('click', () => {
    if (!AppState.destinationLocation) return;
    const temp = { ...AppState.pickupLocation };
    setPickupMarker(AppState.destinationLocation.lat, AppState.destinationLocation.lng, AppState.destinationLocation.name);
    setDestinationMarker(temp.lat, temp.lng, temp.name);
    SoundFX.playNotification();
  });

  // Payment
  document.getElementById('btnSelectPayment').addEventListener('click', () => {
    document.getElementById('modalPayment').classList.remove('hidden');
  });
  document.getElementById('btnClosePayment').addEventListener('click', () => {
    document.getElementById('modalPayment').classList.add('hidden');
  });
  document.querySelectorAll('.payment-option-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.payment-option-item').forEach(i => i.classList.remove('selected'));
      item.classList.add('selected');
      AppState.paymentMethod = {
        id: item.dataset.method,
        name: item.dataset.name
      };
      document.getElementById('currentPaymentName').textContent = item.dataset.name;
      document.getElementById('currentPaymentIcon').innerHTML = `<i class="fa-solid ${item.dataset.icon} ${item.dataset.color}"></i>`;
    });
  });
  document.getElementById('btnConfirmPaymentMethod').addEventListener('click', () => {
    document.getElementById('modalPayment').classList.add('hidden');
    showToast(`Método de pago: ${AppState.paymentMethod.name}`, 'info');
  });

  // Promo
  document.getElementById('btnOpenPromo').addEventListener('click', () => {
    document.getElementById('modalPromo').classList.remove('hidden');
  });
  document.getElementById('btnClosePromo').addEventListener('click', () => {
    document.getElementById('modalPromo').classList.add('hidden');
  });
  document.getElementById('btnApplyPromoCode').addEventListener('click', () => {
    const code = document.getElementById('inputPromoCode').value;
    applyPromoCode(code);
  });
  document.getElementById('btnRemovePromo').addEventListener('click', removePromoCode);
  document.querySelectorAll('.promo-item-sample').forEach(item => {
    item.querySelector('.btn-copy-code').addEventListener('click', () => {
      applyPromoCode(item.dataset.code);
    });
  });

  // Chat
  document.getElementById('btnOpenChat').addEventListener('click', () => {
    AppState.unreadChatCount = 0;
    updateChatUI();
    document.getElementById('modalChat').classList.remove('hidden');
  });
  document.getElementById('btnCloseChat').addEventListener('click', () => {
    document.getElementById('modalChat').classList.add('hidden');
  });
  document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInputText');
    sendChatMessage(input.value);
    input.value = '';
  });
  document.querySelectorAll('.quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      sendChatMessage(chip.dataset.msg);
    });
  });

  // Phone Call
  document.getElementById('btnCallDriver').addEventListener('click', () => {
    if (AppState.activeDriver) {
      showToast(`Llamando al ${AppState.activeDriver.name}...`, 'info');
      window.location.href = `tel:${AppState.activeDriver.phone}`;
    }
  });

  // Safety
  document.getElementById('btnSafety').addEventListener('click', () => {
    document.getElementById('modalSafety').classList.remove('hidden');
  });
  document.getElementById('btnSosActiveRide').addEventListener('click', () => {
    document.getElementById('modalSafety').classList.remove('hidden');
  });
  document.getElementById('btnCloseSafety').addEventListener('click', () => {
    document.getElementById('modalSafety').classList.add('hidden');
  });
  document.getElementById('btnShareTripWhatsApp').addEventListener('click', () => {
    const msg = encodeURIComponent(`Hola, estoy navegando en PIRATAS Pailón con el ${AppState.activeDriver ? AppState.activeDriver.name : 'Capitán asignado'}. Placa: ${AppState.activeDriver ? AppState.activeDriver.plate : '3948-LNP'}. Seguimiento satelital en curso.`);
    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  });

  // History
  document.getElementById('btnHistory').addEventListener('click', () => {
    renderTripHistory();
    document.getElementById('modalHistory').classList.remove('hidden');
  });
  document.getElementById('btnCloseHistory').addEventListener('click', () => {
    document.getElementById('modalHistory').classList.add('hidden');
  });

  // Driver Mode Request Simulation
  document.getElementById('btnSimulateRideRequest').addEventListener('click', simulateIncomingDriverRequest);
  document.getElementById('driverOnlineToggle').addEventListener('change', (e) => {
    AppState.driverIsOnline = e.target.checked;
    const label = document.getElementById('driverOnlineStatusText');
    label.textContent = e.target.checked ? 'CONECTADO' : 'DESCONECTADO';
    label.style.color = e.target.checked ? 'var(--piratas-neon-green)' : 'var(--text-dim)';
    showToast(e.target.checked ? 'Conectado para recibir viajes' : 'Modo desconectado', 'info');
  });

  // Rating Stars
  document.querySelectorAll('.star-btn').forEach(star => {
    star.addEventListener('click', () => {
      const val = parseInt(star.dataset.value);
      document.querySelectorAll('.star-btn').forEach((s, idx) => {
        if (idx < val) s.classList.add('active');
        else s.classList.remove('active');
      });
      const feedbackMap = {
        1: 'Mala experiencia 😞',
        2: 'Regular 😐',
        3: 'Aceptable 🙂',
        4: 'Buen viaje 👍',
        5: '¡Excelente capitán! ⭐⭐⭐⭐⭐'
      };
      document.getElementById('ratingTextFeedback').textContent = feedbackMap[val];
    });
  });

  document.querySelectorAll('.btn-tip').forEach(tipBtn => {
    tipBtn.addEventListener('click', () => {
      document.querySelectorAll('.btn-tip').forEach(b => b.classList.remove('active'));
      tipBtn.classList.add('active');
    });
  });

  document.getElementById('btnSubmitRating').addEventListener('click', () => {
    showToast('¡Gracias por tu reseña en PIRATAS Pailón!', 'success');
    resetBookingToIdle();
  });
}

// =============================================================================
// 11. INITIALIZATION ON LOAD
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  loadHistoryFromStorage();
  initMap();
  renderQuickPlaces();
  renderVehicleCards();
  setupEventListeners();

  setTimeout(() => {
    showToast('¡Bienvenido a PIRATAS Pailón! 🏴‍☠️ Elige tu destino', 'info');
  }, 800);
});
