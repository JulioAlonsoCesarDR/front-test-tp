import { Dialog, DialogContent, DialogContentText, Grid, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles';
import { useAddressContext } from '../context/AddressContext';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';

function ResizeMap({ isOpen }) {
  const map = useMap();
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        map.invalidateSize();
      }, 300);
    }
  }, [isOpen, map]);
  return null;
}

const Maps = ({isOpen, handleClose}) => {
  const { selectedIp } = useAddressContext();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Dialog
      fullScreen={fullScreen}
      open={isOpen}
      onClose={handleClose}
      maxWidth="md"
      aria-labelledby="responsive-dialog-title"
    >
      <DialogContent style={{ padding: 0 }}>
        <MapContainer
          center={[selectedIp?.latitude ?? 0, selectedIp?.longitude ?? 0]}
          zoom={20}
          scrollWheelZoom={true}
          style={{ height: "80vh", width: "100vw" }}
        >
          <ResizeMap isOpen={isOpen} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[selectedIp?.latitude ?? 0, selectedIp?.longitude ?? 0]}>
            <Popup>
              {selectedIp?.city}, {selectedIp?.region}, {selectedIp?.country_name}
            </Popup>
          </Marker>
        </MapContainer>
      </DialogContent>
    </Dialog>


  )
}

export default Maps
