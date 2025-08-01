export interface TableProps{
    title: string;
    place_of_origin: string;
    artist_display: string;
    inscriptions: string;
    date_start: number;
    date_end: number;
    id:number
  }
  
  
export  interface DataType{
    config: {iiif_url:string; website_url:string;};
    data:TableProps[];
    info:{license_links:string[]; license_text:string; version:string;};
    pagination:{current_page:number; limit:number; next_url:string; offset:number; total:number; total_pages:number};
  };