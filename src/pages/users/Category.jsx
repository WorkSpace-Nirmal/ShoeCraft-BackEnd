
import React, { useEffect, useState } from 'react'
import { DB } from './components/Header'
import { useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

function Category() {
  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${DB}/products`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }
        return response.json()
      })
      .then((data) => {
        setProducts(data)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const categories = [
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    )
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Header />

      <main className="flex-1">

        <section className="bg-gradient-to-r from-gray-950 to-gray-700 px-6 sm:px-8 lg:px-12 py-20 text-white">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            ShoeCraft Collection
          </p>

          <h1 className="text-4xl font-black md:text-6xl">
            Find Your Perfect Style
          </h1>

          <p className="mt-5 max-w-xl text-gray-300 leading-relaxed">
            Explore our footwear categories and discover the perfect pair
            for every occasion.
          </p>

        </section>

        <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-14">

          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-700 mb-2">
              Explore ShoeCraft
            </p>

            <h2 className="text-3xl font-bold text-gray-900">
              Shop by Category
            </h2>

            <p className="mt-2 text-gray-500">
              Choose your favourite footwear category.
            </p>
          </div>

          {loading && (
            <p className="py-16 text-center text-gray-500">
              Loading categories...
            </p>
          )}

          {!loading && error && (
            <p className="py-16 text-center text-red-500">
              {error}. Please check whether JSON Server is running.
            </p>
          )}

          {!loading && !error && categories.length === 0 && (
            <p className="py-16 text-center text-gray-500">
              No categories available.
            </p>
          )}

          {!loading && !error && categories.length > 0 && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {categories.map((item) => {

                const categoryProducts = products.filter(
                  (product) => product.category === item
                )

                return (
                  <div
                    key={item}
                    onClick={() => navigate(`/collections/${encodeURIComponent(item)}`)}
                    className="group relative h-80 cursor-pointer overflow-hidden rounded-2xl bg-gray-200 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    <img
                      src={categoryProducts[0]?.image}
                      alt={item}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    <div className="absolute bottom-0 left-0 w-full p-7 text-white">

                      <p className="mb-2 text-sm font-medium text-gray-300">
                        {categoryProducts.length} Products
                      </p>

                      <h3 className="text-2xl font-bold">
                        {item}
                      </h3>

                      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-amber-400 transition group-hover:gap-4">
                        Explore Collection
                        <span>→</span>
                      </div>

                    </div>

                  </div>
                )
              })}

            </div>
          )}

        </section>

      </main>

      <Footer />

    </div>
  )
}

export default Category
