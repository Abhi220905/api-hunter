import axios from "axios";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);

  const showApi = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/product`);
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const trash = async (id) => {
    try {
      if (confirm("Delete this item?")) {
        await axios.delete(`${import.meta.env.VITE_API_URL}/product/${id}`);
        showApi();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    showApi();
  }, []);

  return (
    <div className="container mt-4">
      <Link to="/addProduct" className="btn btn-primary mb-3">
        Add Product
      </Link>

      <div className="row g-4">
        {data.map((ele) => (
          <div className="col-md-4" key={ele.id}>
            <div className="card shadow h-100">
              <img src={ele.screenshot} className="card-img-top" />

              <div className="card-body">
                <h5>{ele.title}</h5>
                <p>{ele.description}</p>
                <p>{ele.due_date}</p>

                <button
                  className="btn btn-danger me-2"
                  onClick={() => trash(ele.id)}
                >
                  Delete
                </button>

                <NavLink
                  to={`/updateProduct/${ele.id}`}
                  className="btn btn-warning"
                >
                  Update
                </NavLink>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
