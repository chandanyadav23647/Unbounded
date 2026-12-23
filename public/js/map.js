const mapContainer = document.getElementById('map');
let locData=JSON.parse(mapContainer.dataset.loc);
let hasValidCoord=Array.isArray(locData.coordinates) && locData.coordinates.length===2;
let centreCoord=hasValidCoord?locData.coordinates:[77.2090, 28.6139];
console.log("locData:    ",locData);
console.log("locData.coordinates:    ",locData.coordinates);
console.log("hasValidCoord:    ",hasValidCoord);
console.log("centreCoord:    ",centreCoord);
let title=map.dataset.title;
if (mapContainer) {
const map = new mapboxgl.Map({
	    accessToken: mapContainer.dataset.token, 
    container: 'map',
    style: 'mapbox://styles/mapbox/standard',
    projection: 'globe',
    zoom: 9,
    // center: [77.2090, 28.6139]
    center: centreCoord
  });
  map.addControl(new mapboxgl.NavigationControl());
  map.scrollZoom.disable();

  map.on('style.load', () => {
	    map.setFog({});
  });

  const marker1 = new mapboxgl.Marker({color:'red'})
        .setLngLat(centreCoord)
		.setPopup(	
			new mapboxgl.Popup({offset:25})
		    .setHTML(`<h4>${title}</h4> <p>Exact location will be provided after bookings.</p>`)
		    .setMaxWidth("300px")
		)
        .addTo(map);
 
}
