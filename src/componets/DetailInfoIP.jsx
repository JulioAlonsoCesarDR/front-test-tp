import {  Grid, IconButton, Typography, Tooltip, TextField  } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ScreenSearchDesktopIcon from '@mui/icons-material/ScreenSearchDesktop';
import { useState } from 'react';
import { useGetAddresses } from '../hooks/useAddresses';
import { ipv4Regex, ipv6Regex } from '../helpers/validateIP';


const apiKey = process.env.REACT_APP_API_KEY;
const DetailInfoIP = () => {

    const {reload} = useGetAddresses();
    const [ip, setIp] = useState("");
    const [error, setError] = useState(false);
    const [infoIP, setInfoIP] = useState(null);

    const handleChange = (e) => {
      const value = e.target.value;
      setIp(value);
      // Validar si es IPv4 o IPv6
      if (ipv4Regex.test(value) || ipv6Regex.test(value)) {
        setError(false);
      } else {
        setError(true);
      }
    };


  const saveAddress = async () => {
    const response = await fetch("https://api-test-tp.onrender.com/api/address", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...infoIP
      })

    }).then(res => {{
      console.log('res', res)
      if (!res.ok && res.status === 413 ) {
        console.log('res', res)
        alert("Error: " + 'La IP ya está registrada en la BD');
        return;
      }
      if (!res.ok) {
        console.log('res', res)
        alert("Error: " + 'No se pudo guardar la IP');
        return;
      }
      reload();
      return res.json();
    } })
  };
  const searchIp = async () => {
      fetch(`https://api.ipdata.co/${ip}?api-key=${apiKey}`, {
        method: "GET",
        headers: {
          "Accept": "application/json"
        }
      })
        .then(response => {
          if (!response.ok) {
            throw new Error("Error en la consulta: " + response.status);
          }
          return response.json(); // convierte la respuesta a JSON
        })
        .then(data => {
          setInfoIP({
            ip: data.ip,
            city: data.city,
            region: data.region,
            country_name: data.country_name,
            country_code: data.country_code,
            latitude: data.latitude,
            longitude: data.longitude,
          });
        })
        .catch(error => {
          console.error("Hubo un problema con la petición:", error);
        });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    searchIp();
  };

  return (
    <Grid container size={12} spacing={2} alignItems={'center'} justifyContent={'center'}>
      <Grid size={{xs:12, md: 6}}
        sx={{backgroundColor: '#ffffffc9', borderRadius: '10px'}}
        p={2}
      >
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Buscar IP"
            type="text"
            value={ip}
            onChange={handleChange}
            error={error}
            helperText={error ? "Dirección IP inválida" : ""}

            slotProps={{
              input: {
                size: 'medium',
                endAdornment:
                <Tooltip title="Buscar IP">
                  <IconButton
                    disabled={error || ip.length === 0}
                    type="submit"
                    size='large'
                    aria-label="Search">
                      <ScreenSearchDesktopIcon />
                  </IconButton>
                </Tooltip>
                  ,
              },
            }}
          />
        </form>
      </Grid>
        {infoIP && !error &&
        (
          <Grid container spacing={2} size={{xs:12, md: 8}} justifyContent={'center'} alignItems={'center'} textAlign={'center'}>
            <Grid size={{xs:12, md: 3}}>
              <Typography variant="h6" gutterBottom>
                IP
              </Typography>
              <Typography variant="h6" gutterBottom>
                {infoIP?.ip}
              </Typography>
            </Grid>

            <Grid size={{xs:12, md: 3}}>
              <Typography variant="h6" gutterBottom>
                Ciudad
              </Typography>
              <Typography variant="h6" gutterBottom>
                {infoIP?.city}
              </Typography>
            </Grid>

            <Grid size={{xs:12, md: 3}}>
              <Typography variant="h6" gutterBottom>
                Región
              </Typography>
              <Typography variant="h6" gutterBottom>
                {infoIP?.region}
              </Typography>
            </Grid>

            <Grid size={{xs:12, md: 3}}>
              <Typography variant="h6" gutterBottom>
                País
              </Typography>
              <Typography variant="h6" gutterBottom>
                {infoIP?.country_name}
              </Typography>
            </Grid>
            <Grid>
              <Tooltip title="Guardar IP">

                <IconButton
                  onClick={saveAddress}
                  tooltip="Guardar IP"
                  type="submit"
                  size='large'
                  aria-label="Search">
                    <SaveIcon color='primary' /> 
                </IconButton>
              </Tooltip>
            </Grid>

          </Grid>
        )
        }
    </Grid>
  )
}

export default DetailInfoIP