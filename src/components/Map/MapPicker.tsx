import React, { useCallback, useRef, useState } from 'react'
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'

type LatLng = {
  lat: number
  lng: number
}

interface MapPickerProps {
  initialCenter?: LatLng
  zoom?: number
  onLocationSelect: (location: LatLng) => void
}

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '20px',
  border: '2px solid #ccc'
}

const MapPicker: React.FC<MapPickerProps> = ({
  initialCenter = { lat: 13.6929, lng: -89.2182 },
  zoom = 14,
  onLocationSelect
}) => {
  const mapRef = useRef<google.maps.Map | null>(null)
  const { ATP_API_GOOGLE_MAP } = atpenv

  const [markerPosition, setMarkerPosition] = useState<LatLng | null>(null)

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: ATP_API_GOOGLE_MAP as string
  })

  const handleMapLoad = useCallback(
    (map: google.maps.Map) => {
      mapRef.current = map

      const locationButton = document.createElement('button')
      locationButton.textContent = 'Utilizar mi ubicación'
      locationButton.classList.add('custom-map-btn')

      locationButton.style.backgroundColor = '#fff'
      locationButton.style.border = '2px solid #ccc'
      locationButton.style.padding = '8px 25px'
      locationButton.style.margin = '10px'
      locationButton.style.cursor = 'pointer'
      locationButton.style.borderRadius = '20px'
      locationButton.style.fontSize = '14px'

      locationButton.onclick = () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const { latitude, longitude } = position.coords
              const coords = { lat: latitude, lng: longitude }
              setMarkerPosition(coords)
              map.setCenter(coords)
              onLocationSelect(coords)
            },
            () => alert('No se pudo obtener la ubicación.')
          )
        } else {
          alert('Geolocalización no soportada.')
        }
      }

      map.controls[window.google.maps.ControlPosition.TOP_LEFT].push(
        locationButton
      )
    },
    [onLocationSelect]
  )

  const handleMapClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const lat = e.latLng.lat()
        const lng = e.latLng.lng()
        const coords = { lat, lng }
        setMarkerPosition(coords)
        onLocationSelect(coords)
      }
    },
    [onLocationSelect]
  )
  const grayMapStyle = [
    {
      elementType: 'geometry',
      stylers: [{ color: '#f5f5f5' }]
    },
    {
      elementType: 'labels.icon',
      stylers: [{ color: 'red' }]
    },
    {
      elementType: 'labels.text.fill',
      stylers: [{ color: '#616161' }]
    },
    {
      elementType: 'labels.text.stroke',
      stylers: [{ color: '#f5f5f5' }]
    },
    {
      featureType: 'administrative.land_parcel',
      stylers: [{ color: 'green' }]
    },
    {
      featureType: 'poi',
      stylers: [{ color: 'blue' }]
    },
    {
      featureType: 'road',
      stylers: [{ color: '#ffffff' }]
    },
    {
      featureType: 'transit',
      stylers: [{ color: 'orange' }]
    },
    {
      featureType: 'water',
      stylers: [{ color: '#c9c9c9' }]
    }
  ]

  if (!isLoaded) return <p>Cargando mapa...</p>

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={markerPosition || initialCenter}
      zoom={zoom}
      onClick={handleMapClick}
      onLoad={handleMapLoad}
      options={{
        styles: grayMapStyle,
        disableDefaultUI: true,
        zoomControl: true
      }}
    >
      {markerPosition && <Marker position={markerPosition} />}
    </GoogleMap>
  )
}

export default React.memo(MapPicker)
