import { Box, Button, Typography } from "@mui/material";
import { Link } from '@mui/material';
import MenuDavid from "./menuDavid";
import { useState } from "react";
import InformeColeccion from "../components/InformeColeccion.tsx"

type ItemData = {
  id: 0;
  nombre: "";
  marca: "";
  tipo: "";
  precio: 0;
};

function Reports() {  
    
  const [pulsado, setPulsado] = useState(false);
  const [tableData, setTableData] = useState<ItemData[]>([]);

  async function infoCollection() {
    setPulsado(true);
        try {
          const response = await fetch('http://localhost:3030/getItems'); // endpoint
          const result = await response.json();
          setTableData(result.data);
        } catch (error) {
          console.error('Error fetching data:', error);
        }
    }
  

  return (
    <>
    <Box sx={{padding:"10px"}}>
    <MenuDavid origen={"Reports"}/>
    </Box>
      <Button onClick={infoCollection} variant="contained">Mostrar informe</Button>

      {pulsado && <InformeColeccion data={tableData} />}
    </>
  );
}

export default Reports;

