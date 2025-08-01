import {  Paginator, type PaginatorPageChangeEvent } from 'primereact/paginator';

interface Props {
  totalRecords: number;
  setPage: (value: number) => void;
  setCount: (value: number) => void;
  setLoading: (value: boolean) => void;
  count:number;
}

export default function PaginatorParent({ totalRecords, setPage , setCount  , count ,setLoading}: Props) {
  const onPageChange = (event: PaginatorPageChangeEvent) => {
    console.log(event);
    setPage(event.page + 1);
    setCount(event.first)
    setLoading(true);
  };

  return (
    <div className="card p-0 -mt-1 h-12 fixed bottom-0.5  transform -translate-x-0.2">
      <Paginator
        first={count}
        rows={12}
        totalRecords={totalRecords}
        onPageChange={onPageChange}
      />
    </div>
  );
}
