import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { OverlayPanel } from 'primereact/overlaypanel';
import { useEffect, useRef, useState } from 'react';
import type { TableProps } from './types';


export default function TableShown({ data  , page}: { data: TableProps[] , page:number }) {

  const [selectedRows, setSelectedRows] = useState<TableProps[]>(
    () => JSON.parse(sessionStorage.getItem("selectedRows") || "[]")
  );
  const [version, setVersion] = useState(false); // acts like a trigger

  const [toggleButton, setToggleButton] = useState(false);
  const [inputSelectionRows , setInputSelectionRows] = useState(
    JSON.parse(sessionStorage.getItem("totalFullPages") || "0") + 
    JSON.parse(sessionStorage.getItem("reminder") || "0")
  );

  const overlayRef = useRef<OverlayPanel>(null);
  const arrowHeaderTemplate = () => (
    <div
      onClick={(e) => {
        setToggleButton((prev) => !prev);
        overlayRef.current?.toggle(e); // ✅ Show overlay at click position
      }}
      className="cursor-pointer flex items-center justify-center w-full"
    >
      {toggleButton ? '⬇️' : '⬆️'}
    </div>
  );


  useEffect(() => {
    const currentSelected: TableProps[] = JSON.parse(sessionStorage.getItem("selectedRows") || "[]");
    const currentPageIds = new Set(data.map(item => item.id));
    console.log(currentPageIds , "currentPageIds");
    const filtered = currentSelected.filter(item => !currentPageIds.has(item.id));
    const finaled = [...filtered, ...selectedRows.filter(item => !filtered.some(i => i.id === item.id))];
    sessionStorage.setItem("selectedRows", JSON.stringify(finaled));

  }, [selectedRows, data]);


  useEffect(() => {
    if(page <= JSON.parse(sessionStorage.getItem("totalFullPages")|| "0")){
      setSelectedRows(data);
    }
    if(page === (JSON.parse(sessionStorage.getItem("totalFullPages")!) + 1)){
      console.log("Run");
      const value = JSON.parse(sessionStorage.getItem("totalFullPages") || "0");
      setSelectedRows(data.slice(0,value));
    }
  }, [data , version]);
  
  
    const handleInputSelect = (input: number, pageSize = 12) => {
      const totalFullPages = Math.floor(input / pageSize);
      const remainder = input % pageSize;
      console.log(totalFullPages , remainder)

      sessionStorage.setItem("totalFullPages",JSON.stringify(totalFullPages));
      sessionStorage.setItem("remainder",JSON.stringify(remainder));
      setVersion(true);
      // sessionStorage.setItem("selectedRows" , "[]");
    };
  
  
   return (
    <div className="h-[80vh] relative card-table hide-scrollbar w-[100vw] -mt-25 max-sm:-mt-20">
      <DataTable
        value={data}
        stripedRows
        scrollable
        scrollHeight="90vh"
        cellSelection
        emptyMessage="No records found"
        tableStyle={{ minWidth: '50rem' }}
        selectionMode="checkbox"
        selection={selectedRows}
        onSelectionChange={(e) => setSelectedRows(e.value)}
        dataKey="id"
      >
        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
        <Column header={arrowHeaderTemplate} style={{ minWidth: '3rem' }} />
        <Column field="title" header="Title" style={{ minWidth: '10rem' }} />
        <Column field="place_of_origin" header="Place" style={{ minWidth: '10rem' }} />
        <Column field="artist_display" header="Artist" style={{ minWidth: '10rem' }} />
        <Column field="inscriptions" header="Inscriptions" style={{ minWidth: '12rem' }} />
        <Column field="date_start" header="Start-Date" style={{ minWidth: '6rem' }} />
        <Column field="date_end" header="End-Date" style={{ minWidth: '6rem' }} />
      </DataTable>

      <OverlayPanel ref={overlayRef} dismissable className="p-4 shadow-lg">
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Enter value"
            className="border p-1 rounded w-full"
            onChange={(e) => setInputSelectionRows(parseInt(e.target.value))}
            value={inputSelectionRows}
          />
          <button className="border-4  px-3 py-1 rounded-2xl" 
          onClick={()=>handleInputSelect(inputSelectionRows )}
          >
            Submit
          </button>
        </div>
      </OverlayPanel>
    </div>
  );
}