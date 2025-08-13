import { useState } from "react";
import {
  fetchProducts,
  deleteProductApi,
  createProduct,
} from "../api/products";
import { IProduct, IProductCreate } from "../interfaces/interfaces";
import Spinner from "../components/Spinner";
import ProductCard from "../components/ProductCard";
import { toast } from "react-toastify";
import {
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import Pagination from "../components/Pagination";
import AddProduct from "../components/AddProduct";

export default function HomePage() {
  const [offset, setOffset] = useState(0);
  const [isPageChanging, setIsPageChanging] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const limit = 10;
  const total = 30;
  const queryClient = useQueryClient();

  const prevPage = () => {
    setIsPageChanging(true);
    setOffset((prev) => Math.max(0, prev - limit));
  };

  const nextPage = () => {
    setIsPageChanging(true);
    setOffset((prev) => (prev + limit < total ? prev + limit : prev));
  };

  const queryOptions: UseQueryOptions<IProduct[], Error> = {
    queryKey: ["products", offset],
    queryFn: () => fetchProducts(offset, limit),
  };

  const { data: products, isLoading, isFetching } = useQuery(queryOptions);
  const handleDelete = async (id: number) => {
    try {
      await deleteProductApi(id);
      toast.success("Producto eliminado");
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar");
    }
  };

  const handleSaveProduct = async (data: IProductCreate) => {
    console.log("Guardar producto", { ...data, categoryId: 1 });
    try {
      await createProduct({
        ...data,
        categoryId: 1,
        images: ["https://placehold.co/600x400"],
      });
      setModalOpen(false);
      toast.success("Producto creado correctamente");
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar");
    }
    //setModalOpen(false);
  };

  const productsArray = Array.isArray(products) ? products : [];

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Lista de Productos</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="btn btn-outline-primary"
        >
          <i className="fa-solid fa-plus"></i> Añadir Producto
        </button>
      </div>

      {isLoading ? (
        <Spinner />
      ) : productsArray.length === 0 ? (
        <p>No hay productos disponibles.</p>
      ) : (
        <>
          {isFetching && isPageChanging && <Spinner />}

          {(!isFetching || !isPageChanging) && (
            <>
              <Pagination
                offset={offset}
                limit={limit}
                total={total}
                onNext={nextPage}
                onPrev={prevPage}
                currentLength={productsArray.length}
              />

              <div className="row g-3">
                {productsArray.map((p) => (
                  <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                    <ProductCard
                      product={p}
                      onDelete={() => handleDelete(p.id)}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      <AddProduct
        show={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveProduct}
      />
    </div>
  );
}
