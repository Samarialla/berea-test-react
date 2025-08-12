import { IPaginations } from "../interfaces/IPaginations";

export default function Pagination({
  offset,
  limit,
  total,
  currentLength,
  onPrev,
  onNext,
}: IPaginations) {
  return (
    <nav aria-label="Page navigation">
      <ul className="pagination justify-content-start p-1 align-items-center">
        <li className={`page-item p-1 ${offset === 0 ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={onPrev}
            disabled={offset === 0}
          >
            Anterior
          </button>
        </li>
        <li
          className={`page-item p-1 ${
            offset + limit >= total ? "disabled" : ""
          }`}
        >
          <button
           className="page-link"
            onClick={onNext}
            disabled={(offset + limit) >= total}
          >
            Siguiente
          </button>
        </li>
        <li className="mt-2 ms-3">
          Mostrando del {offset + 1} al{" "}
          {offset + currentLength > total ? total : offset + currentLength}
        </li>
      </ul>
    </nav>
  );
}
