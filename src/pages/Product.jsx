import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

const Product = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const { id } = useParams();

  const singleProduct = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/product/${id}`
      );
      reset(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    singleProduct();
  }, [id]);

  // add / update
  async function Add(data) {
    try {
      if (id == null) {
        await axios.post(`${import.meta.env.VITE_API_URL}/product`, data);
        alert("Product Added");
      } else {
        await axios.put(`${import.meta.env.VITE_API_URL}/product/${id}`, data);
        alert("Product Updated");
      }
      reset();
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="container col-md-6 my-5 shadow p-4">
      <h3 className="text-center">Product Form</h3>

      <form onSubmit={handleSubmit(Add)}>
        <input
          {...register("title")}
          className="form-control mt-3"
          placeholder="Title"
        />

        <textarea
          {...register("description")}
          className="form-control mt-3"
          placeholder="Description"
        />

        <input
          type="date"
          {...register("due_date")}
          className="form-control mt-3"
        />

        <input
          {...register("screenshot")}
          className="form-control mt-3"
          placeholder="Image URL"
        />

        <button className="btn btn-info mt-3 w-100">
          {id ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Product;
