import logo from './logo.svg';
import './App.css';
import { Box, Grid, IconButton, TextField } from '@mui/material';
import ScreenSearchDesktopIcon from '@mui/icons-material/ScreenSearchDesktop';
import { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';


const initialRows = [
  { id: 1, ip: "8.8.8.8", pais: "US", ciudad: "Mountain View", isp: "Google LLC" },
  { id: 2, ip: "1.1.1.1", pais: "AU", ciudad: "Sydney", isp: "Cloudflare" },
  { id: 3, ip: "200.33.171.1", pais: "MX", ciudad: "CDMX", isp: "UNAM" },
   { id: 1, ip: "8.8.8.8", pais: "US", ciudad: "Mountain View", isp: "Google LLC" },
  { id: 2, ip: "1.1.1.1", pais: "AU", ciudad: "Sydney", isp: "Cloudflare" },
  { id: 3, ip: "200.33.171.1", pais: "MX", ciudad: "CDMX", isp: "UNAM" },
   { id: 1, ip: "8.8.8.8", pais: "US", ciudad: "Mountain View", isp: "Google LLC" },
  { id: 2, ip: "1.1.1.1", pais: "AU", ciudad: "Sydney", isp: "Cloudflare" },
  { id: 3, ip: "200.33.171.1", pais: "MX", ciudad: "CDMX", isp: "UNAM" },
   { id: 1, ip: "8.8.8.8", pais: "US", ciudad: "Mountain View", isp: "Google LLC" },
  { id: 2, ip: "1.1.1.1", pais: "AU", ciudad: "Sydney", isp: "Cloudflare" },
  { id: 3, ip: "200.33.171.1", pais: "MX", ciudad: "CDMX", isp: "UNAM" },
   { id: 1, ip: "8.8.8.8", pais: "US", ciudad: "Mountain View", isp: "Google LLC" },
  { id: 2, ip: "1.1.1.1", pais: "AU", ciudad: "Sydney", isp: "Cloudflare" },
  { id: 3, ip: "200.33.171.1", pais: "MX", ciudad: "CDMX", isp: "UNAM" },
];

function App() {

  const [rows, setRows] = useState(initialRows);
  const [filterText, setFilterText] = useState("");

  const columns = [
    { field: "ip", headerName: "IP", width: 150 },
    { field: "pais", headerName: "País", width: 120 },
    { field: "ciudad", headerName: "Ciudad", width: 180 },
    { field: "isp", headerName: "ISP", width: 200 },
  ];

  // Filtrado simple por coincidencia en cualquier campo
  const filteredRows = rows.filter((row) =>
    Object.values(row).some((value) =>
      value.toString().toLowerCase().includes(filterText.toLowerCase())
    )
  );

    const [ip, setIp] = useState("");
    const [error, setError] = useState(false);

    // Regex para IPv4 e IPv6
    const ipv4Regex =
      /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
    const ipv6Regex =
      /^(([0-9a-fA-F]{1,4}:){7}([0-9a-fA-F]{1,4}|:))|(([0-9a-fA-F]{1,4}:){1,7}:)$/;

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

  return (
    <div className="App">
      <Grid
        className="App-header"
        container
        direction='column'
        spacing={2}
        justifyContent="center"
        alignItems="center"
        p={2}
      >

        <Grid size={{xs:12, md: 6}}
          sx={{backgroundColor: '#ffffffc9', borderRadius: '10px'}}
          p={2}
        >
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
                endAdornment: <IconButton size='large' aria-label="Search"> <ScreenSearchDesktopIcon /> </IconButton>,
              },
            }}
          />
        </Grid>
        <Grid size={{xs:12, md: 8}} p={2}
          sx={{ borderRadius: '10px', border: '2px solid #ffffffc9', backgroundColor: '#ffffff15'}}
        >
          <Grid size={{xs:12, md: 6}}
          sx={{backgroundColor: '#ffffffc9', borderRadius: '10px'}}
          mb={2}
        >
            <TextField
              label="Filtrar registros"
              variant="filled"
              fullWidth
              margin="normal"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              sx={{margin: 0}}
            />
        </Grid>
          <Box sx={{ height: 400, width: "100%" }}>
            <DataGrid
              rows={filteredRows}
              columns={columns}
              pageSize={5}
              rowsPerPageOptions={[5, 10]}
            />
          </Box>
        </Grid>
      
      </Grid>

    </div>
  );
}

export default App;
