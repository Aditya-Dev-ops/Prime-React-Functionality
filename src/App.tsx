import { useEffect, useState } from 'react';
import axios from "axios";       
import TableShown from './components/TableShown';
import Loader from './components/Loader';
import PaginatorParent from './components/Paginator';
import type { TableProps } from './components/types';


const App = () => {
  const [data , setData] = useState<TableProps[]>();
  const [page , setPage] = useState(0);
  const [count , setCount]= useState(0);
  const [totalPages , setTotalPages] = useState(0);
  const [isLoading , setIsLoading] = useState(false);
  // console.log(page ,(Math.floor(page /12) +1), data , totalPages);
  console.log(page ,"App PAge");
  
  useEffect(()=>{
    setIsLoading(true);
    axios.get(`https://api.artic.edu/api/v1/artworks?page=${page}`)
     .then(res => {
      setData(res.data.data);
      setPage(res.data.pagination.current_page );
      setTotalPages( res.data.pagination.total_pages );
    })
    .catch(err => console.error(err));
    setIsLoading(false);
  },[page , isLoading]);

  return (   
      <div className='w-[100vw] h-[100%] relative  flex overflow-hidden   hide-scrollbar'>
        <div className='relative h-[100vh] w-[100vw] overflow-hidden  flex flex-col justify-center items-center hide-scrollbar shadow-2xl'>
           {
            data && !isLoading ? 
            <>
            <TableShown page={page} data={data!}             
             />
            <PaginatorParent
            setLoading={setIsLoading}
            count={count} setCount={setCount!} setPage={setPage!} totalRecords={totalPages} />
            </>
            : <Loader/>
           }
        </div>
      </div>
  )
}

export default App