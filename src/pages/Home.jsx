import React, { Suspense, use, useEffect } from 'react'
import getAllProducts from '../api'
import Product from '../components/Product'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, STATUS } from '../Store/productSlice'

const Home = () => {




  const ProductsList = () => {
    const dispatch = useDispatch();
    const { data: Products, status } = useSelector((state) => state.products);


    // const Products = use(getAllProducts);

    useEffect(() => {
      dispatch(fetchProducts());

    }, []);
    if (status === STATUS.LOADING) {
      return <h1>Loading ..........</h1>
    }
    if (status === STATUS.ERROR) {
      return <h1>Error ..........</h1>
    }





    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {Products?.map((product) => (
          <Product key={product.id} data={product} />
        ))}
      </div>
    )

  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className='text-3xl font-bold text-gray-800 mb-8 text-center'>Our Products</h2>
      <ProductsList />
      {/* <Suspense fallback={<p>Data is loading .....</p>}>
        <ProductsList />
      </Suspense> */}
    </div>
  )
}

export default Home