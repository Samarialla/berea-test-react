import { useParams, useNavigate, Link } from "react-router-dom";
import { fetchProduct, fetchRelatedProducts } from "../api/products";
import Spinner from "../components/Spinner";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useQuery } from "@tanstack/react-query";
import { Navigation, Pagination } from "swiper/modules";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(Number(id)),
    enabled: !!id,
  });

  const { data: relatedProducts, isLoading: loadingRelated } = useQuery({
    queryKey: ["relatedProducts", product?.category?.id],
    queryFn: () => fetchRelatedProducts(product!.slug),
    enabled: !!product?.category?.id,
  });

  if (isLoading) return <Spinner />;

  if (!product)
    return <div className="container mt-4">Producto no encontrado</div>;

  return (
    <div className="container  mt-4">
      <button
        className="btn btn-outline-primary mb-3"
        onClick={() => navigate("/products")}
      >
        <i className="fa-solid fa-arrow-left"></i> Volver
      </button>
      <div className="row d-flex justify-content-center ">
        <div className="col-md-4 ">
          {product.images && product.images.length > 1 ? (
            <Swiper
              modules={[Navigation, Pagination]}
              navigation
              pagination={{ clickable: true }}
              spaceBetween={10}
              slidesPerView={1}
            >
              {product.images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={img}
                    alt={product.title}
                    className="img-fluid card-detail shadow-lg bg-body rounded"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="img-fluid rounded w-50"
            />
          )}
        </div>
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <h3>{product.price} $</h3>
          <span className="badge rounded-pill bg-success mt-3">
            {product.category?.name}
          </span>
        </div>
      </div>

      {loadingRelated ? (
        <Spinner />
      ) : relatedProducts && relatedProducts.length > 0 ? (
        <>
          <h5 className="mt-5">Productos Relacionados</h5>
          <div className="row mt-3">
            {relatedProducts.map((p: any) => (
              <div key={p.id} className="col-6 col-sm-4 col-md-3 col-lg-2 mb-3">
                <Link
                  to={`/products/${p.id}`}
                  className="text-decoration-none text-dark"
                >
                  <div className="card h-100">
                    <img
                      src={p.images[0]}
                      className="card-img-top product-image"
                      alt={p.title}
                      loading="lazy"
                    />
                    <div className="card-body p-2">
                      <span className="card-title"><strong>{p.title}</strong></span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
