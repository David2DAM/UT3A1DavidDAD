import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import MaterialTable from "@material-table/core";
import { ExportCsv, ExportPdf } from "@material-table/exporters";

type ItemData = {
  id: 0;
  nombre: "";
  marca: "";
  tipo: "";
  precio: 0;
};
type PropsInforme = {
  data: ItemData[];
};



function InformeColeccion({ data }: PropsInforme) {
  const total = data.reduce((acc, item) => acc + item.precio, 0);

  return (
    <div>
      <MaterialTable
        title="Informe de Colección"
        columns={[
          { title: "Nombre", field: "nombre", filtering: false },
          { title: "Marca", field: "marca" },
          { title: "Tipo", field: "tipo" },
          { title: "Precio", field: "precio", type: "numeric", filtering: false },
        ]}
        data={data}
        options={{
          filtering: true,
          columnsButton: true,
          draggable: true,
          exportMenu: [
            {
              label: "Exportar CSV",
              exportFunc: (cols, d) => ExportCsv(cols, d, "informe"),
            },
            {
              label: "Exportar PDF",
              exportFunc: (cols, d) => ExportPdf(cols, d, "informe"),
            },
          ],
          headerStyle: {
            backgroundColor: "#90caf9",
            color: "#000",
          },
        }}
      />

      {/* Footer personalizado */}
      <div style={{ padding: "16px", fontWeight: "bold" }}>
        Total Precio: {total} €
      </div>
    </div>
  );
}

export default InformeColeccion;