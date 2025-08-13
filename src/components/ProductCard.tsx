import { IProduct } from '../interfaces/interfaces';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onDelete }: { product: IProduct; onDelete: () => void }) {
  return (
    <div className="card h-100 shadow-lg bg-body rounded">
      <div className="position-relative">
        <Link to={`/products/${product.id}`}>
          <img src={product.images?.[0]} className="card-img-top product-image" alt={product.title} loading="lazy" />
        </Link>
        <button className="btn btn-sm position-absolute top-0 end-0 m-2 btn-danger" onClick={onDelete}>
          <i className="fa fa-trash"></i>
        </button>
      </div>
      <div className="card-body">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text text-truncate">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <small className="badge bg-success">{product.category?.name}</small>
         <h2><strong>{product.price} $</strong></h2> 
        </div>
      </div>
    </div>
  );
}
