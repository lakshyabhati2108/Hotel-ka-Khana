import Header from './common/Header'
import Footer from './common/Footer'
import Product from './common/Product'
import { data } from './common/data'

export default function App() {
  return (
    <>
      <Header />
      <div className='flex-1 max-w-[1320px] w-full mx-auto px-4 py-6'>
        <div className='gap-5 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 '>

          {data.map((v,i) =>{
            return(
              <Product id/>
            )
          })}
          
        </div>
      </div>
      <Footer />
    </>
  )
}




