// 1. Create the map
var map = L.map('map').setView([8.227169669237417, 124.25569135837566], 14); // Centered on Manila

// 2. Add the base map (tiles)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// 3. Define your GeoJSON data for some points
var myGeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "Villa Verde" },
      "geometry": { "type": "Point", "coordinates": [124.24292390575422, 8.233275253840803 ] }
    },
    {
      "type": "Feature",
      "properties": { "name": "Del Carmen" },
      "geometry": { "type": "Point", "coordinates": [124.2597134248423, 8.234387401324046, ] }
    },

    {
      "type": "Feature",
      "properties": { "name": "Pala-O tog" },
      "geometry": { "type": "Point", "coordinates":  [124.25618584922144, 8.226625721624968] }
    },
    {
      "type": "Feature",
      "properties": { "name": "Tambacan" },
      "geometry": { "type": "Point", "coordinates": [ 124.23512191052693,8.222637417395493,] }
    }
  ]
};

// 4. Add the GeoJSON data to the map
L.geoJSON(myGeoJSON, {
    onEachFeature: function (feature, layer) {
        // Add a popup to each point
        layer.bindPopup("<b>" + feature.properties.name + "</b>");
    }
}).addTo(map);