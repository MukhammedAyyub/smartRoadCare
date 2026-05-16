export function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

export function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const UZBEKISTAN_REGIONS = {
  tashkent: { name: "Tashkent", center: [41.2995, 69.2401] },
  samarkand: { name: "Samarkand", center: [39.6542, 66.9597] },
  bukhara: { name: "Bukhara", center: [39.7680, 64.4556] },
  fergana: { name: "Fergana", center: [40.3842, 71.7891] },
  andijan: { name: "Andijan", center: [40.7821, 72.3442] },
  namangan: { name: "Namangan", center: [41.0011, 71.6722] },
  kashkadarya: { name: "Kashkadarya", center: [38.8606, 65.7986] },
  surkhandarya: { name: "Surkhandarya", center: [37.2265, 67.2783] },
  jizzakh: { name: "Jizzakh", center: [40.1158, 67.8422] },
  syrdarya: { name: "Syrdarya", center: [40.3769, 68.6554] },
  navoi: { name: "Navoi", center: [40.0844, 65.3792] },
  khorezm: { name: "Khorezm", center: [41.5428, 60.6317] },
  karakalpakstan: { name: "Karakalpakstan", center: [42.4611, 59.6003] },
};

export const EMERGENCY_CONTACTS = {
  tashkent: { police: "102", ambulance: "103", fire: "101", roadService: "+998 71 233 09 09", gasEmergency: "104" },
  samarkand: { police: "102", ambulance: "103", fire: "101", roadService: "+998 66 233 11 11", gasEmergency: "104" },
  bukhara: { police: "102", ambulance: "103", fire: "101", roadService: "+998 65 223 22 22", gasEmergency: "104" },
  fergana: { police: "102", ambulance: "103", fire: "101", roadService: "+998 73 244 33 33", gasEmergency: "104" },
  andijan: { police: "102", ambulance: "103", fire: "101", roadService: "+998 74 226 44 44", gasEmergency: "104" },
  namangan: { police: "102", ambulance: "103", fire: "101", roadService: "+998 69 227 55 55", gasEmergency: "104" },
  kashkadarya: { police: "102", ambulance: "103", fire: "101", roadService: "+998 75 225 66 66", gasEmergency: "104" },
  surkhandarya: { police: "102", ambulance: "103", fire: "101", roadService: "+998 76 222 77 77", gasEmergency: "104" },
  jizzakh: { police: "102", ambulance: "103", fire: "101", roadService: "+998 72 226 88 88", gasEmergency: "104" },
  syrdarya: { police: "102", ambulance: "103", fire: "101", roadService: "+998 67 225 99 99", gasEmergency: "104" },
  navoi: { police: "102", ambulance: "103", fire: "101", roadService: "+998 79 223 10 10", gasEmergency: "104" },
  khorezm: { police: "102", ambulance: "103", fire: "101", roadService: "+998 62 224 11 11", gasEmergency: "104" },
  karakalpakstan: { police: "102", ambulance: "103", fire: "101", roadService: "+998 61 222 12 12", gasEmergency: "104" },
};