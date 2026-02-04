import './App.css';
import { Grid } from '@mui/material';
import DetailInfoIP from './componets/DetailInfoIP';
import TableInfo from './componets/TableInfo';
import { AddressProvider } from './context/AddressContext';

function App() {
  return (
    <AddressProvider>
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
          <DetailInfoIP/>
          <Grid size={{xs:12, md: 10}} p={2}
            sx={{ borderRadius: '10px', border: '2px solid #ffffffc9', backgroundColor: '#ffffff15'}}
          >
            <TableInfo/>
          </Grid>
        </Grid>

      </div>
    </AddressProvider>

  );
}

export default App;
