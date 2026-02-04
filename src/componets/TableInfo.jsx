import { Box, Grid, IconButton, TextField, Tooltip } from '@mui/material';
import { DataGrid, renderActionsCell } from '@mui/x-data-grid';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import { useEffect, useState } from 'react';
import { useGetAddresses } from '../hooks/useAddresses';
import { useAddressContext } from '../context/AddressContext';
import Maps from './Maps';

  const TableInfo = () => {
  const { rows, loading, error } = useGetAddresses();
  const [filterText, setFilterText] = useState("");
  const [filterRows, setFilterRows] = useState(rows);
  const { setSelectedIp } = useAddressContext();
  const [openMaps, setOpenMaps] = useState(false);

  useEffect(() => {
    setFilterRows(rows);
  }, [rows])


  const columns = [
    { field: "ip", headerName: "IP", width: 150 },
    { field: "country_name", headerName: "País", width: 150 },
    { field: "country_code", headerName: "Código País", width: 120 },
    { field: "city", headerName: "Ciudad", width: 150 },
    { field: "region", headerName: "Región", width: 150 },
    { field: "latitude", headerName: "Latitud", width: 120 },
    { field: "longitude", headerName: "Longitud", width: 120 },
    { field: "actions", headerName: "Acciones", width: 200, renderCell: (params) => (
      <Grid container justifyContent="center">
        <Grid>
          <Tooltip title="Mostar mapa">
            <IconButton
              tooltip="Mostrar mapa"
              type="submit"
              size='large'
              onClick={() => handleShowMap(params.row)}
              aria-label="Delete">
                <LocationPinIcon color='success' />
            </IconButton>
          </Tooltip>
        </Grid>

        <Grid>
          <Tooltip title="Eliminar IP">
            <IconButton
              onClick={() => handleDelete(params.row.id)}

              tooltip="Eliminar IP"
              type="submit"
              size='large'
              aria-label="Delete">
                <DeleteForeverIcon color='error' />
            </IconButton>
          </Tooltip>
        </Grid>
      </Grid>
    ) },
  ];

    const handleShowMap = (item) => {
      setSelectedIp(item);
      setOpenMaps(true);
    }

    const filteredRows = filterRows.filter((row) =>
        Object.values(row).some((value) =>
          value.toString().toLowerCase().includes(filterText.toLowerCase())
        )
      );

    const handleDelete = (id) => {
      const seguro = window.confirm("¿Seguro que quieres eliminar este registro?");
        if (!seguro) return;

      fetch(`https://api-test-tp.onrender.com/api/address/${id}`, {
        method: "DELETE",
      })
        .then((res) => {
          if (!res.ok) { return; }
          setFilterRows((prevRows) => prevRows.filter((row) => row.id !== id));
        })
        .catch((error) => console.error(error));
    }

    if (loading) return <p>Cargando...</p>;
    if (error) return <p>{error}</p>;

    return (


      <Grid container >
        <Maps isOpen={openMaps} handleClose={()=> setOpenMaps(false)}/>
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
    )
  }

export default TableInfo