// Buat peta
var map = L.map('map').setView([-6.2, 106.8], 10);

// Basemap OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'OpenStreetMap'
}).addTo(map);

// Ambil data GeoJSON
fetch('data/data.geojson')
    .then(res => res.json())
    .then(data => {

        L.geoJSON(data, {
            onEachFeature: function (feature, layer) {

                var isi = "";

                for (var key in feature.properties) {
                    isi += key + ": " + feature.properties[key] + "<br>";
                }

                layer.bindPopup(isi);
            }
        }).addTo(map);

    });