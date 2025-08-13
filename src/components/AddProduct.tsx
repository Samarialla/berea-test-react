import { useForm } from "react-hook-form";
import { IProductCreate } from "../interfaces/interfaces";
import { IFormCreactedProduct } from "../interfaces/IFormCreactedProduct";

export default function AddProduct({
  show,
  onClose,
  onSave,
}: IFormCreactedProduct) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<IProductCreate>({ mode: "onBlur" });

  const onSubmit = async(data: IProductCreate) => {
    await onSave(data);
    reset();
  };

  if (!show) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex={-1}
      role="dialog"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div
        className="modal-dialog"
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="modal-header">
              <h5 className="modal-title">Añadir Producto</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Título</label>
                <input
                  className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  {...register("title", {
                    required: "El título es obligatorio",
                  })}
                />
                {errors.title && (
                  <div className="invalid-feedback">{errors.title.message}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Precio</label>
                <input
                  type="number"
                  step="0.01"
                  className={`form-control ${errors.price ? "is-invalid" : ""}`}
                  {...register("price", {
                    required: "El precio es obligatorio",
                    valueAsNumber: true,
                    min: {
                      value: 0.01,
                      message: "El precio debe ser mayor a 0",
                    },
                  })}
                />
                {errors.price && (
                  <div className="invalid-feedback">{errors.price.message}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Descripción</label>
                <textarea
                  className={`form-control ${
                    errors.description ? "is-invalid" : ""
                  }`}
                  {...register("description", {
                    required: "La descripción es obligatoria",
                    minLength: { value: 5, message: "Mínimo 5 caracteres" },
                  })}
                />
                {errors.description && (
                  <div className="invalid-feedback">
                    {errors.description.message}
                  </div>
                )}
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  reset();
                  onClose();
                }}
              >
                <i className="fa-solid fa-xmark"></i> Cancelar
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                {isSubmitting ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin"></i> Guardando...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-floppy-disk"></i> Guardar
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
